import sys


def pairings(free, swaps, p):
    if not free:
        if swaps == 0:
            yield p
        return
    first, rest = free[0], free[1:]
    yield from pairings(rest, swaps, p)
    if swaps:
        for other in rest:
            p[first], p[other] = other, first
            yield from pairings([x for x in rest if x != other], swaps - 1, p)
            p[first], p[other] = first, other


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n, m, k = (int(x) for x in data[3 * case + 1:3 * case + 4])
        answer = None
        for p in pairings(list(range(n)), m, list(range(n))):
            if sum(1 for i in range(n) for j in range(i + 1, n) if p[i] > p[j]) == k:
                answer = p
                break
        print(-1 if answer is None else " ".join(str(x + 1) for x in answer))


main()
