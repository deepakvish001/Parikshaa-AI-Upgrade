import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    joints, at = [], 1
    for _ in range(m):
        k = data[at]
        x = 0
        for width in data[at + 1:at + k]:
            x += width
            joints.append(x)
        at += 1 + k
    joints.sort()
    best = run = 0
    for i, x in enumerate(joints):
        if i and x != joints[i - 1]:
            best = max(best, run)
            run = 0
        run += 1
    print(m - best)


main()
