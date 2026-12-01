import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        a = sorted(map(int, data[pos + 2:pos + 2 + n]))
        pos += 2 + n
        lo, hi = 0, n - 1
        boats = 0
        ashore = 0
        while lo < hi:
            if a[lo] + a[hi] >= s:
                # The weakest rower left can sit with the strongest: send them together.
                boats += 1                                                     # viz: pair
                lo += 1
                hi -= 1
            else:
                # Even the strongest rower left is not enough for a[lo]: a[lo] stays ashore.
                ashore = a[lo]                                                 # viz: skip
                lo += 1
        out.append(str(boats))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
