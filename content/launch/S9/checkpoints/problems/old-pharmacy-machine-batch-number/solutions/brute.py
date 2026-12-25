import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, x, w = data[1 + 3 * i:4 + 3 * i]
        count = 0
        low, high = 1, n
        while low < high:
            mid = (low + high) // 2
            yes = 0
            for _ in range(3):
                count += 1
                answer = x <= mid
                if count == w:
                    answer = not answer
                yes += answer
            if yes >= 2:
                high = mid
            else:
                low = mid + 1
        print(low)


main()
