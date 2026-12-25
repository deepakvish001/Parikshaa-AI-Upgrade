import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    h = data[2:2 + n]
    at = 2 + n
    for i in range(q):
        s, w, k = data[at + 3 * i:at + 3 * i + 3]
        found = -1
        for p in range(s - 1, n):
            if h[p] >= w:
                k -= 1
                if k == 0:
                    found = p + 1
                    break
        print(found)


main()
