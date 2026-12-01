import sys

# Keeps the right running totals, but answers with the BOTTOM k slips (the oldest ones):
# pre[k] instead of pre[s] - pre[s - k].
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
            out.append(str(pre[min(k, s)]))
    sys.stdout.write("\n".join(out) + "\n")


main()
