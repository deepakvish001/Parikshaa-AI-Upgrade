import sys


def shared_groups(n, a):
    # Return (length of the longest good stretch, number of good stretches).
    table = [a]
    half = 1
    while 2 * half <= n:
        row = table[-1]
        table.append(list(map(min, row[:-half], row[half:])))
        half *= 2
    left = 0
    longest = 0
    total = 0
    for right in range(n):
        while True:
            size = right - left + 1
            k = size.bit_length() - 1
            common = min(table[k][left], table[k][right - (1 << k) + 1])
            if common >= size:
                break
            left += 1
        total += size  # viz: grow
        longest = max(longest, size)
    return longest, total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1 : n + 1]]
    print(*shared_groups(n, a))


from math import gcd

main()
