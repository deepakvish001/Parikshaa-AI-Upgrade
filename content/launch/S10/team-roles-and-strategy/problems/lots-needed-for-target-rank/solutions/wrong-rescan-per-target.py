import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(it), next(it), next(it)
    s, p, t, e = next(it), next(it), next(it), next(it)
    d = sorted(next(it) for _ in range(n))
    rivals = [(next(it), next(it)) for _ in range(m)]
    answer = []
    for _ in range(q):
        r = next(it)
        k, have, penalty, clock, found = 0, s, p, t, -1
        while True:
            above = 0
            for x, y in rivals:
                if x > have or (x == have and y < penalty):
                    above += 1
            if above + 1 <= r:
                found = k
                break
            if k == n or clock + d[k] > e:
                break
            clock += d[k]
            penalty += clock
            have += 1
            k += 1
        answer.append(found)
    print(*answer)


main()
