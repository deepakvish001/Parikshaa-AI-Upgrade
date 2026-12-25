import sys


def loneliest(n, s, e):
    # Shift i is [s[i], e[i]). Return (nurse number from 1, alone minutes).
    events = []
    for i in range(n):
        events.append((s[i], i + 1, 1))
        events.append((e[i], i + 1, -1))
    events.sort()
    alone = [0] * (n + 1)
    count = who = before = 0
    for time, nurse, step in events:
        if count == 1:
            alone[who] += time - before  # viz: gap
        count += step
        who ^= nurse
        before = time
    best = max(alone[1:])
    return max(i for i in range(1, n + 1) if alone[i] == best), best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(v) for v in data[1:1 + 2 * n:2]]
    e = [int(v) for v in data[2:2 + 2 * n:2]]
    print(*loneliest(n, s, e))


main()
