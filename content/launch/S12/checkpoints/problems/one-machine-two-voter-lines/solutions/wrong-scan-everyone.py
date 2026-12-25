import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, d, k, m, r = data[:5]
    people = [tuple(data[5 + 3 * i:8 + 3 * i]) for i in range(n)]
    out = [-1] * n
    now = 0
    run = 0
    cast = 0
    while True:
        old = []
        rest = []
        for i, (a, s, w) in enumerate(people):
            if out[i] < 0 and a <= now <= a + w:
                (old if s else rest).append(i)
        if not old and not rest:
            later = [a for a, s, w in people if a > now]
            if not later:
                break
            now = min(later)
            continue
        if old and (not rest or run < k):
            who = old[0]
            run += 1
        else:
            who = rest[0]
            run = 0
        out[who] = now + d
        cast += 1
        now += d
        if cast % m == 0:
            now += r
    print(*out)


main()
