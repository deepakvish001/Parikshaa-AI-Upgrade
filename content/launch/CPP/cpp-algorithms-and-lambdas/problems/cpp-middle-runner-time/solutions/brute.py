n = int(input())
t = sorted(map(int, input().split()))
k = (n - 1) // 2
print(t[k], sum(t[k] - x for x in t[:k]), sum(x - t[k] for x in t[k + 1:]))
