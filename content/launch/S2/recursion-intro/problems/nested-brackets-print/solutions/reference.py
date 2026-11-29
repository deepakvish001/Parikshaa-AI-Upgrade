import sys

sys.setrecursionlimit(20000)


def brackets(d):
    # Base case: depth 0 is the empty string, no brackets at all.
    if d == 0:
        return ""  # viz: base
    # Leap of faith: brackets(d - 1) is d - 1 nested pairs. Wrap it in one more pair.
    inner = brackets(d - 1)
    s = "(" + inner + ")"  # viz: wrap
    return s


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(brackets(int(data[1 + q])))
    sys.stdout.write("\n".join(out) + "\n")


main()
