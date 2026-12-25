import sys


def replace_part(row, start, end, new):
    for i, x in zip(range(start - 1, end), new):
        row[i] = x


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0].split()[1])
    row = [int(x) for x in lines[1].split()]
    for j in range(q):
        nums = [int(x) for x in lines[2 + j].split()]
        replace_part(row, nums[0], nums[1], nums[3:])
        print(len(row), sum(row))
    print(" ".join(map(str, row)) if row else "empty")


main()
