def walk(x):
    if x == 1:
        return 0
    best = walk(x - 1)
    if x % 2 == 0:
        best = min(best, walk(x // 2))
    if x % 3 == 0:
        best = min(best, walk(x // 3))
    return best + 1


print(walk(int(input())))
