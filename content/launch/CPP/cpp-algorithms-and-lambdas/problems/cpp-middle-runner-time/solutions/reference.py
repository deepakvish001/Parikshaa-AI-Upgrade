def main():
    n = int(input())
    t = list(map(int, input().split()))
    t.sort()
    k = (n - 1) // 2
    m = t[k]
    ahead = k * m - sum(t[:k])
    behind = sum(t[k + 1:]) - (n - 1 - k) * m
    print(m, ahead, behind)


main()
