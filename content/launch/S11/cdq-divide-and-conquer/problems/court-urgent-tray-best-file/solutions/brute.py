import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    q = next(data)
    files = []
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            a, b, w = next(data), next(data), next(data)
            files.append((a, b, w))
        elif kind == 2:
            files[next(data) - 1] = None
        else:
            A, B = next(data), next(data)
            fit = [f[2] for f in files if f is not None and f[0] <= A and f[1] >= B]
            if fit:
                print(max(fit), fit.count(max(fit)))
            else:
                print(0, 0)


main()
