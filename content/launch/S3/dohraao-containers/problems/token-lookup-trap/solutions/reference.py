import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # box: token name -> how many are in the box. Rule: a key is in box only while its count is
    # at least 1, so len(box) is the number of kinds. Reading never adds a key: box.get(t, 0).
    box = {}
    p = 1
    for i in range(q):
        cmd = data[p]
        t = data[p + 1].decode() if cmd != b"kinds" else ""
        p += 1 if cmd == b"kinds" else 2
        if cmd == b"give":
            x = int(data[p])
            p += 1
            box[t] = box.get(t, 0) + x                             # viz: give
        elif cmd == b"take":
            x = int(data[p])
            p += 1
            have = box.get(t, 0)
            got = min(have, x)
            if have - got == 0:
                box.pop(t, None)
            else:
                box[t] = have - got
            out.append(str(got))                                   # viz: take
        elif cmd == b"ask":
            out.append(str(box.get(t, 0)))                         # viz: ask
        else:
            out.append(str(len(box)))                              # viz: kinds
    sys.stdout.write("\n".join(out) + "\n")


main()
