def main():
    t = int(input())
    for _ in range(t):
        a, k = map(int, input().split())
        counts = []
        for _ in range(a):
            best = 0
            count = 0
            line = []
            for x in map(int, input().split()):
                if x > best:
                    best = x
                    count += 1
                line.append(best)
            print(*line)
            counts.append(count)
        print(*counts)


main()
