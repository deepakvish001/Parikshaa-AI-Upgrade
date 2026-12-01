import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for c in range(t):
        a, b, x = int(data[1 + 3 * c]), int(data[2 + 3 * c]), int(data[3 + 3 * c])
        if x > 2 * min(a, b):  # x changes need x + 1 runs, and the runs of 1 letter alternate with the other
            out.append("-1")                                     # viz: none
            continue
        # start with the letter we have more of: it gets the extra run when x + 1 is odd
        if a >= b:
            big, small, p, q = "0", "1", a, b
        else:
            big, small, p, q = "1", "0", b, a
        runs = x + 1
        nbig = (runs + 1) // 2   # runs of the more frequent letter
        nsmall = runs // 2       # runs of the other letter
        s = []
        for j in range(runs):
            if j % 2 == 0:
                ch = big
                length = p - (nbig - 1) if j == 0 else 1   # all extra copies go in the first run
            else:
                ch = small
                length = q - (nsmall - 1) if j == 1 else 1
            s.append(ch * length)                                # viz: run
        out.append("".join(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
