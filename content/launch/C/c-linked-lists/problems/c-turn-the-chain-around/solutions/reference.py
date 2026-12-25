def main():
    n, k = map(int, input().split())
    codes = input().split()
    order = []
    for b, s in enumerate(range(0, n, k)):
        part = list(range(s, min(s + k, n)))
        if b % 2 == 0:
            part.reverse()
        order.extend(part)
    print(*[codes[i] for i in order])
    print(*[i + 1 for i in order])


main()
