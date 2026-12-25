def main():
    for _ in range(int(input())):
        m, n = map(int, input().split())
        stalls = [tuple(map(int, input().split())) for _ in range(m)]
        taps = [tuple(map(int, input().split())) for _ in range(n)]
        for sx, sy in stalls:
            best, who = -1, -1
            for j, (x, y, r) in enumerate(taps):
                d = (sx - x) ** 2 + (sy - y) ** 2
                if d <= r * r and (who == -1 or d < best):
                    best, who = d, j
            print(who, best)


main()
