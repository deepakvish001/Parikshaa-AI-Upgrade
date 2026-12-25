import sys


def main():
    data = sys.stdin.read().split()
    r = w = wr = ww = 0
    out = []
    for e in data[1:]:
        if e == "R+":
            if w == 0:
                r += 1
            else:
                wr += 1
        elif e == "W+":
            if r == 0 and w == 0 and wr == 0:
                w = 1
            else:
                ww += 1
        else:
            if e == "R-":
                r -= 1
            else:
                w = 0
            if w == 0 and wr > 0:
                r += wr
                wr = 0
            if r == 0 and w == 0 and wr == 0 and ww > 0:
                ww -= 1
                w = 1
        out.append(f"{r} {w} {wr} {ww}")
    print("\n".join(out))


main()
