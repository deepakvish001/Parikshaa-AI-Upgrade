import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    b = [int(t) for t in data[1 + n:1 + 2 * n]]
    # A hash set of the final chart answers "is this id anywhere in B?" in O(1) on average.
    inb = set(b)                                                   # viz: build
    same = 0
    found = 0
    for i in range(n):
        if a[i] == b[i]:
            same += 1                                              # viz: same
        if a[i] in inb:
            found += 1                                             # viz: found
    out.append(f"{same} {found}")
    sys.stdout.write("\n".join(out) + "\n")


main()
