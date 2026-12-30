from bisect import insort


class Orders:
    KINDS = ["placed", "accepted", "cooked", "picked", "delivered", "cancelled"]
    BEFORE = {
        "placed": ("none",),
        "accepted": ("placed",),
        "cooked": ("accepted",),
        "picked": ("cooked",),
        "delivered": ("picked",),
        "cancelled": ("placed", "accepted", "cooked"),
    }

    def __init__(self, wait, limit):
        self.wait, self.limit = wait, limit
        self.arrived = set()
        self.events = {}

    def story(self, order):
        """Goes through the events as they happened: the last step, the time of each step, the refused ids."""
        last, times, refused = "none", {}, []
        for at, place, id in self.events.get(order, []):
            kind = self.KINDS[place]
            if last in self.BEFORE[kind]:
                last = kind
                times[kind] = at
            else:
                refused.append(id)
        return last, times, refused

    def is_closed(self, order, now):
        last, times, _ = self.story(order)
        return last in ("delivered", "cancelled") and now - times[last] >= self.wait

    def event(self, now, id, order, kind, at):
        if id in self.arrived:
            return "repeat"
        self.arrived.add(id)
        if self.is_closed(order, now):
            return "closed"
        insort(self.events.setdefault(order, []), (at, self.KINDS.index(kind), id))
        if id in self.story(order)[2]:
            self.events[order] = [e for e in self.events[order] if e[2] != id]
        return "taken"

    def status(self, order):
        last, times, refused = self.story(order)
        refund = "no"
        if last == "cancelled":
            refund = "full"
        elif last == "delivered" and times["delivered"] - times["cooked"] > self.limit:
            refund = "cold"
        return last, refund, refused


# ---- The program around your class. ----
def main():
    q = int(input())
    orders = Orders(*map(int, input().split()))
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "event":
            now, id, order, kind, at = rest
            print(id, orders.event(int(now), int(id), int(order), kind, int(at)))
        else:
            status, refund, refused = orders.status(int(rest[0]))
            print("order", rest[0], status, refund, *(refused or ["-"]))


main()
