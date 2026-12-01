import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[i]: the longest jump from stone i (0-based)
    jumps = 0
    # TODO: the fewest jumps from the first stone to the last one, or -1
    print(jumps)


main()
