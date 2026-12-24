import sys


def plans(f, a, b):
    if a > b:
        return [0]
    out = []
    for k in range(a, b + 1):
        for left in plans(f, a, k - 1):
            for right in plans(f, k + 1, b):
                out.append(f[k] + max(left, right))
    return out


def main():
    data = sys.stdin.read().split()
    f = [int(x) for x in data[1:]]
    print(min(plans(f, 0, len(f) - 1)))


main()
