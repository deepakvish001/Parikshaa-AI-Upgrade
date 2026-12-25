def main():
    take = 0
    for _ in range(int(input())):
        lamps, n = map(int, input().split())
        lit = 0
        for _ in range(n):
            lamps ^= 1 << (take % 8)
            take += 1
            if lamps & 128:
                lamps ^= 3
            lit += bin(lamps).count("1")
        print(lamps, lit)


main()
