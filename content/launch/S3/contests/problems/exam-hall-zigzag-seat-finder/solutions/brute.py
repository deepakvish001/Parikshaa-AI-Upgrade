import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        a, b, k = int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])

        def held(rows):
            return (rows + 1) // 2 * a + rows // 2 * b

        low, high = 1, k
        while low < high:
            mid = (low + high) // 2
            if held(mid) >= k:
                high = mid
            else:
                low = mid + 1
        place = k - held(low - 1)
        print(low, place if low % 2 == 1 else b - place + 1)


main()
