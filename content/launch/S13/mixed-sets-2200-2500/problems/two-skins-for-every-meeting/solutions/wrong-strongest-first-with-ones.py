import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1:]
    run = 0
    for k, x in enumerate(sorted(s), 1):
        run += x
        if run < k * (k - 1):
            print(-1)
            return
    if run != n * (n - 1):
        print(-1)
        return
    book = [["0"] * n for _ in range(n)]
    left = list(range(n))
    even = 0
    while left:
        left.sort(key=lambda i: s[i])
        p = left.pop()
        book[p][p] = "."
        for q in left:
            x = min(2, s[p])
            s[p] -= x
            s[q] -= 2 - x
            even += x == 1
            book[p][q], book[q][p] = str(x), str(2 - x)
    print(even)
    print("\n".join("".join(r) for r in book))


main()
