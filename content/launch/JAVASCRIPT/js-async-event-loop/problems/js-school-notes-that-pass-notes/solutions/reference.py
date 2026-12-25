import sys
from collections import deque


def main():
    sys.setrecursionlimit(5000)
    data = sys.stdin.read().split()
    n, a, b = int(data[0]), int(data[1]), int(data[2])
    kids = [[] for _ in range(n + 1)]
    kind = [""] * (n + 1)
    text = [""] * (n + 1)
    for i in range(1, n + 1):
        p, k, t = data[3 * i: 3 * i + 3]
        kids[int(p)].append(i)
        kind[i], text[i] = k, t
    out = []
    micro, timers = deque(), deque()

    def give(job):
        what, i = job
        if what == "tick":
            out.append(f"tick {i}")
            if i < a:
                micro.append(("tick", i + 1))
        elif what == "minute":
            out.append(f"minute {i}")
            if i < b:
                timers.append(("minute", i + 1))
        else:
            out.append(text[i])
            for c in kids[i]:
                send(c)

    def send(i):
        if kind[i] == "now":
            give(("note", i))
        elif kind[i] == "soon":
            micro.append(("note", i))
        else:
            timers.append(("note", i))

    if a:
        micro.append(("tick", 1))
    if b:
        timers.append(("minute", 1))
    for c in kids[0]:
        send(c)
    out.append("script over")
    while micro or timers:
        while micro:
            give(micro.popleft())
        if timers:
            give(timers.popleft())
    print("\n".join(out))


main()
