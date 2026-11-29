import sys


def parse_line(line):
    # Return a NEW list with the numbers written on one line. An empty line gives an empty list.
    nums = []
    # TODO: your code here
    return nums


def sum_of(nums):
    # Return the sum of the list.
    # TODO: your code here
    return 0


def best_line(sums):
    # Return the line number (counted from 1) of the largest sum; the first one on a tie.
    # TODO: your code here
    return 1


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    sums = []
    out = []
    for k in range(1, t + 1):
        line = lines[k] if k < len(lines) else ""
        nums = parse_line(line)
        total = sum_of(nums)
        sums.append(total)
        out.append(str(len(nums)) + " " + str(total))
    out.append(str(best_line(sums)))
    sys.stdout.write("\n".join(out) + "\n")


main()
