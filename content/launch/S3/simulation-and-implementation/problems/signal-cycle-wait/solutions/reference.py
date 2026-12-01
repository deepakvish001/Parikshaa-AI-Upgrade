import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    g, y, r, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    cycle = g + y + r          # green [0, g), yellow [g, g + y), red [g + y, cycle)
    for j in range(q):
        t = int(data[4 + j])
        p = t % cycle                                                          # viz: phase
        if p < g:
            out.append("0")                                                    # viz: green
        else:
            out.append(str(cycle - p))                                         # viz: stop
    sys.stdout.write("\n".join(out) + "\n")


main()
