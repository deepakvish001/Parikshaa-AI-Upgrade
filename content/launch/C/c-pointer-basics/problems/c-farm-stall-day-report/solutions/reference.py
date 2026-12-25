def main():
    for _ in range(int(input())):
        input()
        days = [int(x) for x in input().split()]
        top = max(days)
        last = max(i for i, x in enumerate(days, 1) if x == top)
        print(sum(days), top, last)


main()
