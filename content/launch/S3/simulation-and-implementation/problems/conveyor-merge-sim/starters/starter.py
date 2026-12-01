import sys


def solve(d1, s1, d2, s2, out):
    # TODO: append every finish time (belt 1, then belt 2) and the longest idle stretch
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n1, n2 = int(data[0]), int(data[1])
    nums = [int(v) for v in data[2:]]
    d1, s1 = nums[0:2 * n1:2], nums[1:2 * n1:2]
    d2, s2 = nums[2 * n1::2], nums[2 * n1 + 1::2]
    out = []
    solve(d1, s1, d2, s2, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
