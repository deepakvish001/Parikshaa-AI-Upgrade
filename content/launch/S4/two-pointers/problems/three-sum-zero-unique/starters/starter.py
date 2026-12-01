import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    d = [int(v) for v in data[1:1 + n]]   # d[0..n-1], the change of each day
    found = []   # each triplet as the line "x y z"
    # TODO: put every different triplet x <= y <= z with x + y + z = 0 into found, in sorted order
    sys.stdout.write("\n".join([str(len(found))] + found) + "\n")


main()
