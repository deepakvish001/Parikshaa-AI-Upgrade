class Desk:
    def __init__(self, cap, life, send):
        self.cap, self.life, self.send = cap, life, send
        self.choices = {}
        self.seen = set()
        self.otps, self.offers = [], []
        self.had = {}

    def choose(self, user, on, start, end):
        self.choices[user] = (on, start, end)

    def take(self, now, id, user, kind):
        if id in self.seen:
            return False
        self.seen.add(id)
        waiting = self.otps if kind == "otp" else self.offers
        self.noted = getattr(self, "noted", {})
        self.noted[(user, now)] = self.choices.get(user, (True, 0, 0))
        waiting.append((id, user, now))
        return True

    def run(self, now, room):
        dropped = []
        self.otps, room = self.go_over(self.otps, self.check_otp, now, room, dropped)
        self.offers, room = self.go_over(self.offers, self.check_offer, now, room, dropped)
        return dropped

    def go_over(self, waiting, check, now, room, dropped):
        """One pass over one kind. Returns the messages that stay and the room that is left."""
        stay = []
        for message in waiting:
            id, user, taken = message
            verdict = check(user, taken, now) if room > 0 else "wait"
            if verdict == "go" and self.deliver(id):
                room -= 1
                if check == self.check_offer:
                    key = (user, now // 1440)
                    self.had[key] = self.had.get(key, 0) + 1
            elif verdict in ("go", "wait"):
                stay.append(message)
            else:
                dropped.append((id, verdict))
        return stay, room

    def check_otp(self, user, taken, now):
        return "late" if now - taken > self.life else "go"

    def check_offer(self, user, taken, now):
        on, start, end = self.noted[(user, taken)]
        if not on:
            return "off"
        if self.is_quiet(now % 1440, start, end):
            return "wait"
        if self.had.get((user, now // 1440), 0) >= self.cap:
            return "wait"
        return "go"

    def is_quiet(self, minute, start, end):
        if start <= end:
            return start <= minute < end
        return minute >= start or minute < end

    def deliver(self, id):
        return self.send("A", id) or self.send("B", id)


# ---- The program around your class. ----
def main():
    q = int(input())
    cap, life = map(int, input().split())
    broken, out = set(), []

    def send(provider, id):
        if provider in broken:
            return False
        out.append(f"{id} sent {provider}")
        return True

    desk = Desk(cap, life, send)
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "choose":
            user, on, start, end = rest
            desk.choose(user, on == "on", int(start), int(end))
        elif word == "take":
            now, id, user, kind = rest
            out.append(id + (" queued" if desk.take(int(now), id, user, kind) else " repeat"))
        elif word == "run":
            out.append("run " + rest[0])
            for id, reason in desk.run(int(rest[0]), int(rest[1])):
                out.append(f"{id} dropped {reason}")
        elif word == "down":
            broken.add(rest[0])
        else:
            broken.discard(rest[0])
    print("\n".join(out))


main()
