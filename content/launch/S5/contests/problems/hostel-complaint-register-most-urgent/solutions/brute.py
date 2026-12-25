import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    waiting = []
    total = 0
    out = []
    for i in range(q):
        t, u, g = map(int, data[1 + 3 * i:4 + 3 * i])
        if u:
            total += 1
            waiting.append((total, t, u, g))
            continue
        best = None
        for number, when, urgency, grows in waiting:
            score = urgency + (t - when) * grows
            if best is None or score > best[0]:
                best = (score, number, (number, when, urgency, grows))
        if best is None:
            out.append(-1)
        else:
            out.append(best[1])
            waiting.remove(best[2])
    print(*out)


main()
