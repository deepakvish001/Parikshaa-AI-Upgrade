import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    at = 1
    kind = []
    inside, readers_waiting, writers_waiting = set(), set(), []
    for _ in range(q):
        event = data[at]
        at += 1
        if event in "RW":
            kind.append(event)
            p = len(kind)
            if event == "R":
                readers_waiting.add(p)
            else:
                writers_waiting.append(p)
        else:
            p = int(data[at])
            at += 1
            if event == "L":
                inside.discard(p)
            else:
                writers_waiting.remove(p)
        writing = any(kind[x - 1] == "W" for x in inside)
        if not writing:
            if writers_waiting:
                if not inside:
                    inside.add(writers_waiting.pop(0))
            else:
                inside |= readers_waiting
                readers_waiting.clear()
        names = [kind[x - 1] + str(x) for x in sorted(inside)] or ["-"]
        print(*names, "waiting", len(readers_waiting) + len(writers_waiting))


main()
