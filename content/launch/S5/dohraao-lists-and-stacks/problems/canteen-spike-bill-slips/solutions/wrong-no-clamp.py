import sys

# Forgets the case "fewer than k slips": it computes pre[s] - pre[s - k] even when k > s.
# Python reads a negative index from the end of the list, so it prints a wrong number, not an error.
slips = []
pre = [0]


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"+":
            x = int(data[pos])
            pos += 1
            slips.append(x)
            pre.append(pre[-1] + x)
        elif c == b"-":
            if slips:
                slips.pop()
                pre.pop()
        else:
            k = int(data[pos])
            pos += 1
            s = len(slips)
            out.append(str(pre[s] - pre[s - k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
