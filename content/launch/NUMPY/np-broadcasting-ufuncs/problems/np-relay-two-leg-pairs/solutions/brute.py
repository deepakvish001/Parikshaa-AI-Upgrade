def main():
    t = int(input())
    for _ in range(t):
        n, mark = map(int, input().split())
        first = list(map(int, input().split()))
        second = list(map(int, input().split()))
        best = None
        good = 0
        for i in range(n):
            for j in range(n):
                if i == j:
                    continue
                v = first[i] + second[j]
                if v <= mark:
                    good += 1
                if best is None or v < best[0]:
                    best = (v, i, j)
        print(best[0], best[1], best[2], good)


main()
