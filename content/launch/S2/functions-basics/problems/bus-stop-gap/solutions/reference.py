import sys


def abs_diff(x, y):
    # Distance between markers x and y: take the bigger one minus the smaller one,
    # so the answer is never negative. Equal markers give 0.
    if x > y:
        d = x - y  # viz: x-bigger
    else:
        d = y - x  # viz: y-bigger
    return d


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        gap = abs_diff(x, y)  # viz: gap
        out.append(str(gap))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
