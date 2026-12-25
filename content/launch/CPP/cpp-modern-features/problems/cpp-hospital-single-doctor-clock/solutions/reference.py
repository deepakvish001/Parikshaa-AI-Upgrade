import sys


def main():
    t = sys.stdin.read().split()
    wait = []
    cur = None
    nid = 0

    def start(at, p):
        urg, pid, came, mins = p
        return (at + mins, pid, at - came)

    def run(upto):
        nonlocal cur
        while cur is not None and cur[0] <= upto:
            print(*cur)
            done = cur[0]
            cur = None
            if wait:
                best = min(wait, key=lambda p: (-p[0], p[1]))
                wait.remove(best)
                cur = start(done, best)

    i = 1
    for _ in range(int(t[0])):
        c, now = t[i], int(t[i + 1])
        i += 2
        run(now)
        if c == "look":
            print("waiting", len(wait))
        else:
            nid += 1
            p = (int(t[i]), nid, now, int(t[i + 1]))
            i += 2
            if cur is None:
                cur = start(now, p)
            else:
                wait.append(p)
    run(10 ** 18)
    print("idle")


main()
