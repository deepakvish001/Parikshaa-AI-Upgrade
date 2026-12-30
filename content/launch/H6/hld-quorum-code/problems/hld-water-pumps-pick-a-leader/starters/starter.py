class Controller:
    def __init__(self, me, n, disk, send):
        self.state = "follower"
        # TODO: keep what you need

    def wake(self):
        pass

    def receive(self, sender, message):
        pass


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
