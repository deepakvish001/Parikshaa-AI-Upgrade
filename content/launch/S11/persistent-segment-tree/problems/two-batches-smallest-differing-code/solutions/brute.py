import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    for _ in range(q):
        l1, r1, l2, r2 = next(data), next(data), next(data), next(data)
        first, second = {}, {}
        for x in a[l1 - 1:r1]:
            first[x] = first.get(x, 0) + 1
        for x in a[l2 - 1:r2]:
            second[x] = second.get(x, 0) + 1
        for code in sorted(set(first) | set(second)):
            if first.get(code, 0) != second.get(code, 0):
                print(code, first.get(code, 0), second.get(code, 0))
                break
        else:
            print(-1)


main()
