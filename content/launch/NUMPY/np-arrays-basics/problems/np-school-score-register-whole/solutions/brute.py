def main():
    for _ in range(int(input())):
        input()
        quarters = [int(x) for x in input().split()]
        register = []
        lost = 0
        for q in quarters:
            whole = abs(q) // 4
            if q < 0:
                whole = -whole
            register.append(whole)
            lost += q - 4 * whole
        print(*register)
        print("%.2f" % (lost / 4))


main()
