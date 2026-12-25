import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    joints, first, at = {}, [], 1
    for r in range(m):
        k = data[at]
        x = 0
        for width in data[at + 1:at + k]:
            x += width
            joints[x] = joints.get(x, 0) + 1
            if r == 0:
                first.append(x)
        at += 1 + k
    print(m - max((joints[x] for x in first), default=0))


main()
