def main():
    for _ in range(int(input())):
        a = list(map(int, input().split()))[1:]
        if a:
            print(*reversed(a))
            print("1 0")
        else:
            print("empty")
            print("0 0")


main()
