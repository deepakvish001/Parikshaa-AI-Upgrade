import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    masts = [tuple(data[i:i + 3]) for i in range(1, len(data), 3)]
    total = 0
    for x, y, h in masts:
        far = x * x + y * y
        for a, b, c in masts:
            near = a * a + b * b
            if a * y == b * x and a * x + b * y > 0 and near < far and c * c * far >= h * h * near:
                break
        else:
            total += 1
    print(total)


main()
