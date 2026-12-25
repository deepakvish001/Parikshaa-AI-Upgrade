import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    lim = [int(x) for x in data[1:27]]
    cost = [int(x) for x in data[27:]]
    n = len(s)
    best = None
    for mask in range(1 << n):
        run, last, ok, paid = 0, "", True, 0
        for i in range(n):
            if not mask >> i & 1:
                paid += cost[i]
                continue
            run = run + 1 if s[i] == last else 1
            last = s[i]
            if run > lim[ord(s[i]) - 97]:
                ok = False
                break
        if ok and (best is None or paid < best):
            best = paid
    print(best)


main()
