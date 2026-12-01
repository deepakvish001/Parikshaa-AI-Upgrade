import sys


def solve(x, y):
    # TODO: return None if no string of x letters 'a' and y letters 'b' has all
    # neighbours different; otherwise return any such string.
    return None


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = solve(int(data[1 + 2 * k]), int(data[2 + 2 * k]))
        if s is None:
            out.append("NO")
        else:
            out.append("YES")
            out.append(s)
    sys.stdout.write("\n".join(out) + "\n")


main()
