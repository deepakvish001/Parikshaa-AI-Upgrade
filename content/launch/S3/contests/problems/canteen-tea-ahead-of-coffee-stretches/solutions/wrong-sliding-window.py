import sys


def main():
    data = sys.stdin.read().split()
    n, k, sales = int(data[0]), int(data[1]), data[2]
    value = {"T": 1, "C": -1, "S": 0}
    left = lead = total = 0
    for right in range(n):
        lead += value[sales[right]]
        while left <= right and lead >= k:
            total += n - right
            lead -= value[sales[left]]
            left += 1
    print(total)


main()
