import sys


def main():
    data = sys.stdin.read().split()
    n, c, s = int(data[0]), int(data[1]), data[2]
    best, block = n, 0
    for size in range(1, n):
        end = size
        while end < n and s[end] == s[end - size]:
            end += 1
        for presses in range(1, end // size):
            time_taken = n - presses * size + presses * c
            if time_taken < best:
                best, block = time_taken, size
    print(best, block)


main()
