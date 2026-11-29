import sys

OFFSET = 1000  # value x lives in box x + OFFSET: -1000 -> box 0, 1000 -> box 2000


def count_with_offset(a):
    cnt = [0] * (2 * OFFSET + 1)
    for i in range(len(a)):
        x = a[i]
        cnt[x + OFFSET] += 1  # viz: count
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    cnt = count_with_offset(a)
    out = []
    # Walk the boxes from 0 up, so the values come out from smallest to largest.
    # Box b holds the value b - OFFSET: take the offset back off before printing.
    for b in range(len(cnt)):
        if cnt[b] > 0:
            value = b - OFFSET
            out.append(str(value) + " " + str(cnt[b]))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
