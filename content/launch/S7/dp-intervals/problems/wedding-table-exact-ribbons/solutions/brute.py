import sys


def main():
    data = sys.stdin.read().split()
    n, k, t = int(data[0]), int(data[1]), data[2]
    v = [int(x) for x in data[3:]]
    best = -1

    def walk(i, open_ones, tied, joy):
        nonlocal best
        if i == n:
            if not open_ones and tied == k:
                best = max(best, joy)
            return
        walk(i + 1, open_ones, tied, joy)
        walk(i + 1, open_ones + [i], tied, joy)
        if open_ones and t[open_ones[-1]] != t[i]:
            walk(i + 1, open_ones[:-1], tied + 1, joy + v[open_ones[-1]] * v[i])

    walk(0, [], 0, 0)
    print(best)


main()
