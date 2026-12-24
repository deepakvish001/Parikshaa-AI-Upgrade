import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    left = list(range(1 << n))
    answer = 0
    for i in range(m):
        x, y, kind = data[2 + 3 * i: 5 + 3 * i]
        x, y = int(x) - 1, int(y) - 1
        differ = 1 if kind == "D" else 0
        left = [mask for mask in left if ((mask >> x ^ mask >> y) & 1) == differ]
        if not left:
            answer = i + 1
            break
    print(answer)


main()
