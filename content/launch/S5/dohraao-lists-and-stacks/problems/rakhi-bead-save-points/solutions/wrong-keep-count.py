import sys

# Takes the beads off on B, but never lowers the colour counts, so colours that left the string
# are still counted.
beads = []
knots = []
cnt = [0] * 100001
distinct = 0


def main():
    global distinct
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        cmd = data[pos]
        pos += 1
        if cmd == b"+":
            c = int(data[pos])
            pos += 1
            beads.append(c)
            cnt[c] += 1
            if cnt[c] == 1:
                distinct += 1
        elif cmd == b"S":
            knots.append(len(beads))
        elif cmd == b"B":
            if knots:
                mark = knots.pop()
                del beads[mark:]
        else:
            out.append(str(distinct))
    sys.stdout.write("\n".join(out) + "\n")


main()
