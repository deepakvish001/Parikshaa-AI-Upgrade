def main():
    t = int(input())
    for _ in range(t):
        n, l, r, d = map(int, input().split())
        reel = list(map(int, input().split()))
        backup = [reel[i] for i in range(l - 1, r)]
        for i in range(l - 1, r):
            reel[i] += d
        print(*reel)
        print(*backup)


main()
