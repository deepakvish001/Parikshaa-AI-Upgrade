import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, t, start = data[:3]
    inf = 10**9
    hauls = [inf] * (m + 2)
    hauls[start] = 0
    at = 3
    for _ in range(t):
        c = data[at]
        wet = set(data[at + 1:at + 1 + c])
        at += 1 + c
        jump = min(hauls) + 1
        after = [inf] * (m + 2)
        for level in range(1, m + 1):
            if level not in wet:
                after[level] = min(hauls[level - 1], hauls[level], hauls[level + 1], jump)
        hauls = after
    best = min(hauls)
    print(best if best < inf else -1)


main()
