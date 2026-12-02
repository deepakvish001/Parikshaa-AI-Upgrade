import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for t in range(q):
        x = int(data[1 + t])
        # x & (x - 1) removes the lowest 1 bit. It is 0 exactly when x has a single 1 bit.
        low = x & (x - 1)
        if low == 0:
            out.append("YES")  # viz: yes
        else:
            # The highest 1 bit is bit h; the next power of two is one place higher.
            h = x.bit_length() - 1
            ans = 1 << (h + 1)  # viz: next
            out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
