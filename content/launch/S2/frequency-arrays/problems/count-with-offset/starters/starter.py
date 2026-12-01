import sys

OFFSET = 1000  # value x lives in box x + OFFSET


def count_with_offset(a):
    # Return a list cnt with 2001 boxes, where cnt[x + OFFSET] is how many times x appears.
    cnt = [0] * (2 * OFFSET + 1)
    # TODO: your code here
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    cnt = count_with_offset(a)
    out = []
    # Box b holds the value b - OFFSET.
    for b in range(len(cnt)):
        if cnt[b] > 0:
            value = b - OFFSET
            out.append(str(value) + " " + str(cnt[b]))
    sys.stdout.write("\n".join(out) + "\n")


main()
