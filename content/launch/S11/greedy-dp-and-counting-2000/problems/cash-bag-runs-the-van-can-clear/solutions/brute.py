import sys


def main():
    data = sys.stdin.read().split()
    n, C, K = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:]]
    total = 0
    for left in range(n):
        for right in range(left, n):
            bags = sorted(w[left:right + 1])
            low, high, trips = 0, len(bags) - 1, 0
            while low <= high:
                if low < high and bags[low] + bags[high] <= C:
                    low += 1
                high -= 1
                trips += 1
            if trips <= K:
                total += 1
    print(total)


main()
