import sys


def main():
    data = sys.stdin.read().split()
    n, D = int(data[0]), int(data[1])
    temp = [int(x) for x in data[2:]]
    count = 0
    for left in range(n):
        for right in range(left, n):
            run = sorted(temp[left:right + 1])
            if len(run) <= 2 or run[-2] - run[0] <= D or run[-1] - run[1] <= D:
                count += 1
    print(count)


main()
