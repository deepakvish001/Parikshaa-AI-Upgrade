import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    fines = [next(data) for _ in range(n)]
    letters = [0] * n
    for _ in range(q):
        t = next(data)
        if t == 1:
            l, r, c = next(data), next(data), next(data)
            for i in range(l - 1, r):
                if fines[i] > c:
                    fines[i] = c
                    letters[i] += 1
        elif t == 2:
            i, f = next(data), next(data)
            fines[i - 1] = f
        else:
            l, r = next(data), next(data)
            print(sum(letters[l - 1:r]))


main()
