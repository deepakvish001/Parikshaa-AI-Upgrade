def main():
    k, r = map(int, input().split())
    left = list(map(int, input().split()))
    total = sum(left)
    at = next(i for i in range(k) if left[i])
    step = 1
    out = []
    for number in range(1, total + 1):
        out.append(at + 1)
        left[at] -= 1
        if r and number % r == 0:
            step = -step
        if number < total:
            at = (at + step) % k
            while not left[at]:
                at = (at + step) % k
    print(*out)


main()
