def walk(left):
    if left == 0:
        return 1
    total = walk(left - 1)
    if left >= 2:
        total += walk(left - 2)
    return total


print(walk(int(input())) % 1000000007)
