def main():
    d = iter(__import__("sys").stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        a = [int(next(d)) for _ in range(n)]
        b = [int(next(d)) for _ in range(n)]
        real = [x + y for x, y in zip(a, b)]
        shown = [(s + 32768) % 65536 - 32768 for s in real]
        print(*shown)
        print(*real)
        print(sum(1 for p, q in zip(shown, real) if p != q))


main()
