import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = data[2:2 + n]
    rest = data[2 + n:]
    ways, best = 0, -1
    for limit in set(w):
        small = [x <= limit for x in w]
        count = sum(small)
        if count == n:
            continue
        if any(small[rest[2 * j] - 1] != small[rest[2 * j + 1] - 1] for j in range(m)):
            continue
        ways += 1
        diff = abs(count - (n - count))
        if best < 0 or diff < best:
            best = diff
    print(ways, best)


main()
