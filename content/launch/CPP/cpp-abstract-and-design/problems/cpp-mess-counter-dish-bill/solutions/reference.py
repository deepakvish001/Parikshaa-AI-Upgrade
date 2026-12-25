def main():
    n = int(input())
    total = 0
    for _ in range(n):
        kind, x = input().split()
        x = int(x)
        if kind == "T":
            cost = 60 + 8 * x
        elif kind == "C":
            cost = 12 * (x - x // 3)
        else:
            cost = 25 * x - (10 if x >= 4 else 0)
        print(cost)
        total += cost
    print("total", total)


main()
