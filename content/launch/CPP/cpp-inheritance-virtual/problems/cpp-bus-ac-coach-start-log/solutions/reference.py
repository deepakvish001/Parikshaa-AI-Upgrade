def main():
    q = int(input())
    total = 0
    for _ in range(q):
        p = list(map(int, input().split()))
        seats = p[1] if p[0] == 1 else p[1] - 2
        print("Vehicle", seats)
        print("Route", p[2])
        if p[0] == 2:
            print("Cooling", p[3])
        total += seats
        print("Total", total)


main()
