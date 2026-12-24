import sys


def main():
    data = sys.stdin.read().split()
    n, m, p = int(data[0]), int(data[1]), int(data[2])
    nums = [int(x) for x in data[3:]]
    for i in range(p):
        a, b = nums[2 * m + 2 * i], nums[2 * m + 2 * i + 1]
        if a == b:
            print(0, 1)
            continue
        label = list(range(n + 1))
        for j in range(m):
            u, v = nums[2 * j], nums[2 * j + 1]
            old, new = label[u], label[v]
            if old != new:
                label = [new if z == old else z for z in label]
            if label[a] == label[b]:
                print(j + 1, label.count(label[a]) - (label[0] == label[a]))
                break
        else:
            print(-1, 0)


main()
