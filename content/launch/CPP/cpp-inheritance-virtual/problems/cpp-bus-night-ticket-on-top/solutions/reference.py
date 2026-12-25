def main():
    base, rate, extra, q = map(int, input().split())
    total = 0
    for _ in range(q):
        p = list(map(int, input().split()))
        kind, km = p[0], p[1]
        fare = base + rate * km
        if kind >= 2:
            fare += extra
        if kind == 3 and km > 0:
            fare += 15 * p[2]
        total += fare
        print(fare)
    print(total)


main()
