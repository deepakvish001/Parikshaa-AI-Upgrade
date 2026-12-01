import sys

out = []
left = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    kids = list(range(1, n + 1))   # kids[i] sits next (clockwise) to kids[i + 1]
    idx = 0                        # the parcel is with kids[idx]
    for j in range(n - 1):
        s = int(data[1 + j])
        m = len(kids)
        # Python's % is never negative for m > 0, so s % m is the clockwise move.
        idx = (idx + s % m) % m                                                # viz: pass
        gone = kids.pop(idx)
        left.append(gone)                                                      # viz: leave
        if idx == len(kids):
            idx = 0                # the leaver was last in the list: wrap to the front
    out.append(" ".join(map(str, left)))
    out.append(str(kids[0]))                                                   # viz: winner
    sys.stdout.write("\n".join(out) + "\n")


main()
