def walk(s, i):
    if i == len(s):
        return 1
    total = 0
    for size in (1, 2):
        piece = s[i:i + size]
        if len(piece) == size and piece[0] != "0" and int(piece) <= 26:
            total += walk(s, i + size)
    return total


print(walk(input().strip(), 0) % 1000000007)
