import sys


def parse_line(line):
    # A NEW list with the numbers written on one line. An empty line gives an empty list.
    nums = []
    for word in line.split():
        nums.append(int(word))
    return nums


def sum_of(nums):
    # The sum of a list. Python ints never overflow; in C++ and Java this must be 64-bit.
    total = 0
    for x in nums:
        total += x
    return total


def best_line(sums):
    # The line number (counted from 1) of the largest sum. Strict > keeps the first one on a tie.
    best = 0
    for k in range(1, len(sums)):
        if sums[k] > sums[best]:
            best = k
    return best + 1


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    sums = []
    out = []
    for k in range(1, t + 1):
        line = lines[k] if k < len(lines) else ""
        nums = parse_line(line)  # viz: parse
        total = sum_of(nums)  # viz: total
        sums.append(total)
        out.append(str(len(nums)) + " " + str(total))
    best = best_line(sums)  # viz: best
    out.append(str(best))
    sys.stdout.write("\n".join(out) + "\n")


main()
