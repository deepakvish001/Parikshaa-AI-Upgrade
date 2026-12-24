def walk(x, a, b, c):
    if x == 1:
        return 0
    best = a + walk(x - 1, a, b, c)
    if x % 2 == 0:
        best = min(best, b + walk(x // 2, a, b, c))
    if x % 3 == 0:
        best = min(best, c + walk(x // 3, a, b, c))
    return best


print(walk(*map(int, input().split())))
