import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k, n = data[:3]
    shifts = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    best_len, best_start, run, strong = 0, -1, 0, False
    for i in range(2 * m):
        t = i % m
        guards = 0
        for s, e in shifts:
            if s == e or (s < e and s <= t < e) or (s > e and (t >= s or t < e)):
                guards += 1
        if guards >= k:
            run = 0
            strong = True
            continue
        run += 1
        start = (i - run + 1) % m
        if run > best_len or (run == best_len and start < best_start):
            best_len, best_start = run, start
    if not strong:
        print(0, m)
    else:
        print(best_start, best_len)


main()
