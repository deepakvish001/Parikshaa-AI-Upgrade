import sys

# Keeps only ONE save point in a variable: a new S overwrites the old knot, and after one B
# there is no knot left, so nested save points are lost.
beads = []
knot = -1
cnt = [0] * 100001
distinct = 0


def main():
    global distinct, knot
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
            knot = len(beads)
        elif cmd == b"B":
            if knot >= 0:
                while len(beads) > knot:
                    c = beads.pop()
                    cnt[c] -= 1
                    if cnt[c] == 0:
                        distinct -= 1
                knot = -1
        else:
            out.append(str(distinct))
    sys.stdout.write("\n".join(out) + "\n")


main()
