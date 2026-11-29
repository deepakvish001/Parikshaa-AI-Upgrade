import sys


def reverse_range(a, left, right):
    # Reverse the boxes a[left..right] in place: swap the two ends and walk inwards.
    # TODO: your code here
    pass


def reverse_blocks(a, k):
    # Reverse every block of k boxes of a, in place. The last block may be shorter
    # and must be reversed too. Tip: call reverse_range once per block.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    reverse_blocks(a, k)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
