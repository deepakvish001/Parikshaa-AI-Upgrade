import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]            # stick lengths
    xs = [int(t) for t in data[2 + n:2 + n + q]]   # the limit of each customer
    ans = [0] * q
    # TODO: fill ans[k], the largest perimeter for customer k, or 0
    sys.stdout.write("\n".join(map(str, ans)) + "\n")


main()
