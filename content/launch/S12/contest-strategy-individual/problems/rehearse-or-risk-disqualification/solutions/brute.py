import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    events = list(zip(data[3::2], data[4::2]))
    best = 0
    for mask in range(1 << n):
        if bin(mask).count("1") > m:
            continue
        safe = sum(events[i][1] for i in range(n) if mask >> i & 1)
        free = sorted(events[i][0] for i in range(n) if not mask >> i & 1)
        best = max(best, safe + sum(free[:max(0, len(free) - k)]))
    print(best)


main()
