import sys


def fewest_cables(n, a):
    rises = 0
    top = 0
    for i in range(n):
        step = a[i] - a[i - 1]
        rises += max(step, 0)  # viz: span
        top = max(top, a[i])
    return max(rises, top)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(fewest_cables(n, a))


main()
