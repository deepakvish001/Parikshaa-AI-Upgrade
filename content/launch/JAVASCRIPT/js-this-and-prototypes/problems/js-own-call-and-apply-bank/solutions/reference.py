import sys


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    acc = [[int(next(it)), int(next(it))] for _ in range(n)]
    for _ in range(q):
        next(it)
        job = next(it)
        a = acc[int(next(it)) - 1]
        k = int(next(it))
        xs = [int(next(it)) for _ in range(k)]
        if job == "add":
            a[0] += sum(xs)
            res = a[0]
        elif job == "take":
            if sum(xs) > a[0]:
                res = "low"
            else:
                a[0] -= sum(xs)
                res = a[0]
        else:
            res = k
        print(res, a[0], a[1] if a[1] else "-", 2 if a[1] else 1)


main()
