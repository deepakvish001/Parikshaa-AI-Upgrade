import sys

sys.setrecursionlimit(20000)


def is_pal(s, i, j):
    # Return True if s[i .. j] reads the same both ways, using recursion (no loop, no reversed copy).
    # Base case: i >= j. Recursive case: if s[i] != s[j] the answer is False, else check is_pal(s, i + 1, j - 1).
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        out.append("YES" if is_pal(w, 0, len(w) - 1) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
