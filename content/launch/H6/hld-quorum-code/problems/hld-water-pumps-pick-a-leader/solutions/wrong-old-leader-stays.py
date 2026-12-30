class Controller:
    def __init__(self, me, n, disk, send):
        self.me, self.n, self.disk, self.send = me, n, disk, send
        self.state = "follower"
        self.voters = set()

    def to_all(self, kind):
        for other in range(self.n):
            if other != self.me:
                self.send(other, (kind, self.disk["term"]))

    def wake(self):
        if self.state == "leader":
            self.to_all("lead")
            return
        self.disk["term"] += 1
        self.disk["voted"] = self.me
        self.state = "candidate"
        self.voters = {self.me}
        self.to_all("ask")

    def receive(self, sender, message):
        kind, t = message[0], message[1]
        disk = self.disk
        if t > disk["term"]:
            disk["term"] = t
            disk["voted"] = None
            if self.state != "leader":
                self.state = "follower"
        if kind == "ask":
            yes = t == disk["term"] and disk["voted"] in (None, sender)
            if yes:
                disk["voted"] = sender
            self.send(sender, ("vote", disk["term"], yes))
        elif kind == "vote":
            if self.state == "candidate" and t == disk["term"] and message[2]:
                self.voters.add(sender)
                if 2 * len(self.voters) > self.n:
                    self.state = "leader"
                    self.to_all("lead")
        elif kind == "lead":
            if t == disk["term"] and self.state == "candidate":
                self.state = "follower"
            self.send(sender, ("heard", disk["term"]))


# ---- The program around your class. ----
def words(message):
    return " ".join({True: "yes", False: "no"}[x] if isinstance(x, bool) else str(x) for x in message)


def main():
    q = int(input())
    n = int(input())
    waiting, sent = [], []
    disks = [{"term": 0, "voted": None} for _ in range(n)]

    def start(i):
        return Controller(i, n, disks[i], lambda to, message: sent.append((i, to, message)))

    nodes = [start(i) for i in range(n)]
    for _ in range(q - 1):
        kind, x = input().split()
        i, head = int(x), kind
        sent.clear()
        if kind == "wake":
            nodes[i].wake()
        elif kind == "crash":
            nodes[i] = start(i)
        elif not waiting:
            print("no message")
            continue
        else:
            place = i % len(waiting)
            source, i, message = waiting[place] if kind == "copy" else waiting.pop(place)
            if kind == "lose":
                print(f"lost {words(message)} from {source} to {i}")
                continue
            head = f"{words(message)} from {source}"
            nodes[i].receive(source, message)
        waiting.extend(sent)
        line = [head, f"{i} {nodes[i].state} term {disks[i]['term']}"]
        print(" | ".join(line + [f"to {to}: {words(message)}" for _, to, message in sent]))


main()
