import sys


def main():
    import itertools
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t, l, r = data[1::3], data[2::3], data[3::3]
    best = None
    for order in itertools.permutations(range(n)):
        done = [False] * n
        total = 0
        for i in order:
            total += t[i]
            if done[(i - 1) % n]:
                total += l[i]
            if done[(i + 1) % n]:
                total += r[i]
            done[i] = True
        if best is None or total < best:
            best = total
    print(best)


main()
