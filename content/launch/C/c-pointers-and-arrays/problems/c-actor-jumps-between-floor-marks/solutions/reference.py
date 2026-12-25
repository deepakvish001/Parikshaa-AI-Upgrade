import sys


def main():
    nums = [int(x) for x in sys.stdin.read().split()]
    n = nums[0]
    q = nums[1]
    marks = nums[2:2 + n]
    here = 1
    for step in nums[2 + n:2 + n + q]:
        target = here + step
        if 1 <= target <= n:
            here = target
        marks[here - 1] += 1
        print(here, marks[here - 1])


main()
