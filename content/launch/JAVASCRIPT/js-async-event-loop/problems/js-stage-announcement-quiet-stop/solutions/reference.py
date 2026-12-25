import sys


def main():
    t = sys.stdin.read().split()
    q, ms = int(t[0]), int(t[1])
    p = 2
    for _ in range(q):
        k, stop = int(t[p]), int(t[p + 1])
        p += 2
        events = []
        for _ in range(k):
            events.append(("val", int(t[p]), int(t[p + 1]), int(t[p + 2])))
            p += 3
        events.append((t[p], int(t[p + 1]), 0, 0))
        p += 2
        now = 0
        got = []
        how, returns = "done", 0
        for kind, d, v, c in events:
            if kind == "hang" or d > ms:
                now += ms
                returns = 1
                break
            now += d
            if kind == "end":
                break
            if kind == "err":
                how = "error"
                break
            got.append(f"{v}@{now}")
            if len(got) == stop:
                how, returns = "left", 1
                break
            now += c
        print(f"got {','.join(got) or '-'} ; {how} {now} ; returns {returns} ; timers 0")


main()
