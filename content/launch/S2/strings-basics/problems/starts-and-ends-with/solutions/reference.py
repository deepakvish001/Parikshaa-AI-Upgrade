import sys


def starts_with(w, p):
    # A piece longer than the word can never fit, so check the length first.
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[0:m] == p


def ends_with(w, p):
    # The last m characters of w start at index n - m.
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[n - m:] == p


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + 2 * k].decode()
        p = data[2 + 2 * k].decode()
        at_start = starts_with(w, p)
        at_end = ends_with(w, p)  # viz: both
        if at_start and at_end:
            label = "BOTH"
        elif at_start:
            label = "START"
        elif at_end:
            label = "END"
        else:
            label = "NONE"
        out.append(label)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
