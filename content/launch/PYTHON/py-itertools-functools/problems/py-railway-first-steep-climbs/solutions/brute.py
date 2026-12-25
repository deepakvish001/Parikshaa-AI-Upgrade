import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, k = data[0], data[1], data[2]
    heights = data[3:3 + n]
    found = []
    used = 0 if k == 0 else n
    i = 1
    while i < n and len(found) < k:
        if heights[i] - heights[i - 1] > limit:
            found.append((heights[i - 1], heights[i]))
            if len(found) == k:
                used = i + 1
        i += 1
    print(len(found), used)
    for a, b in found:
        print(a, b)


main()
