import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[0], data[1], data[2]
    cost = data[3:]
    best = None
    for mask in range(1 << (n - 1)):
        last, total, spans, ok = 0, 0, 0, True
        for i in range(1, n + 1):
            if i == n or mask >> (i - 1) & 1:
                if not low <= i - last <= high:
                    ok = False
                    break
                spans += 1
                last = i
                if i < n:
                    total += cost[i - 1]
        if ok and (best is None or (total, spans) < best):
            best = (total, spans)
    if best is None:
        print(-1)
    else:
        print(best[0], best[1])


main()
