import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    ties = [sorted(data[2 + 2 * i:4 + 2 * i]) for i in range(m)]

    def cross(p, q):
        return p[0] < q[0] < p[1] < q[1] or q[0] < p[0] < q[1] < p[1]

    for i in range(m):
        for j in range(i):
            if cross(ties[i], ties[j]):
                print(0)
                return
    used = set()
    for a, b in ties:
        used.add(a)
        used.add(b)

    def fill(free, chords):
        if not free:
            return 1
        total = 0
        for i in range(1, len(free)):
            new = (free[0], free[i])
            if all(not cross(new, c) for c in chords):
                total += fill(free[1:i] + free[i + 1:], chords + [new])
        return total

    print(fill([p for p in range(1, n + 1) if p not in used], ties) % 1000000007)


main()
