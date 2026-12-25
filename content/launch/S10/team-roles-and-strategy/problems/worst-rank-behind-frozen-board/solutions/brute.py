import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    m, s, p, k = next(data), next(data), next(data), next(data)
    needs = []
    total = 0
    for _ in range(m):
        solved, pen, c = next(data), next(data), next(data)
        add = sorted(next(data) for _ in range(c))
        for x in range(c + 1):
            have = solved + x
            cost = pen + sum(add[:x])
            if have > s or (have == s and cost < p):
                needs.append(x)
                total += x
                break
    cap = min(k, total)
    most = [0] * (cap + 1)
    for need in needs:
        for used in range(cap, need - 1, -1):
            if most[used - need] + 1 > most[used]:
                most[used] = most[used - need] + 1
    print(1 + most[cap])


main()
