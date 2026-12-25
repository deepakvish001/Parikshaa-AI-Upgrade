import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    taken = set(val[1:])
    out = []
    for token in data[3 * n + 2:3 * n + 2 + q]:
        x = int(token)
        while x in taken:
            x += 1
        out.append(x)
    print(*out)


main()
