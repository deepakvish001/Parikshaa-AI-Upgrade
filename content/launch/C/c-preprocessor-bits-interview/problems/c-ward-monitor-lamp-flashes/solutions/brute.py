def main():
    for _ in range(int(input())):
        l, r, working = map(int, input().split())
        total = 0
        for v in range(l, r + 1):
            total += bin(v & working).count("1")
        print(total)


main()
