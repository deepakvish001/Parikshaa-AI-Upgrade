import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    bulbs = [0] * n
    p = 2
    for _ in range(q):
        op = data[p]
        if op == "?":
            print(bulbs[int(data[p + 1])])
            p += 2
            continue
        for i in range(int(data[p + 1]), int(data[p + 2]) + 1):
            if op == "S":
                bulbs[i] = 1
            elif op == "C":
                bulbs[i] = 0
            else:
                bulbs[i] = 1 - bulbs[i]
        p += 3
    print(sum(bulbs))


main()
