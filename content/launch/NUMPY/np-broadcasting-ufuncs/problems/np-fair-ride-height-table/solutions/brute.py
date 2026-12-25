def main():
    for _ in range(int(input())):
        m, n = map(int, input().split())
        height = list(map(int, input().split()))
        low = list(map(int, input().split()))
        high = list(map(int, input().split()))
        for h in height:
            print("".join("1" if low[j] <= h <= high[j] else "0" for j in range(n)))


main()
