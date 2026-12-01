import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    # 2 stacks that always have the same height: plates[i] is the weight of plate i from the
    # bottom, and best[i] is the heaviest of plates 0..i. The heaviest on the whole stack is
    # best[-1], and a pop removes the top of both, so the answer below comes back by itself.
    plates = []
    best = []
    for _ in range(q):
        if data[pos] == b"+":
            w = int(data[pos + 1])
            pos += 2
            plates.append(w)
            best.append(w if not best or w > best[-1] else best[-1])          # viz: push
        else:
            pos += 1
            if plates:
                plates.pop()
                best.pop()                                                     # viz: pop
        if best:
            out.append(str(best[-1]))                                          # viz: show
        else:
            out.append("EMPTY")                                                # viz: empty
    sys.stdout.write("\n".join(out) + "\n")


main()
