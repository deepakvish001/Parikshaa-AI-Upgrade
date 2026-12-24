def walk(s, i, lo, hi):
    if i == len(s):
        return 1
    total = 0
    for size in (1, 2, 3):
        piece = s[i:i + size]
        if len(piece) == size and piece[0] != "0" and lo <= int(piece) <= hi:
            total += walk(s, i + size, lo, hi)
    return total


low, high = map(int, input().split())
print(walk(input().strip(), 0, low, high) % 1000000007)
