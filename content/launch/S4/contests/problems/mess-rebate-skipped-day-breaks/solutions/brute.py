import sys


def main():
    data = sys.stdin.read().split()
    n, k, days = int(data[0]), int(data[1]), data[2]
    total = 0
    for i in range(n):
        if days[i] != "S":
            continue
        left = i
        while left > 0 and days[left - 1] != "E":
            left -= 1
        right = i
        while right + 1 < n and days[right + 1] != "E":
            right += 1
        if days[left:right + 1].count("S") >= k:
            total += 1
    print(total)


main()
