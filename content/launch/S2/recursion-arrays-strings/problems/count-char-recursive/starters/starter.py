import sys

sys.setrecursionlimit(20000)


def count_from(s, i, c):
    # Return how many times c appears in s[i ..], using recursion (no loop, no str.count).
    # Base case: i == len(s), the count is 0. Recursive case: (1 if s[i] == c else 0) + count_from(s, i + 1, c).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + 2 * k].decode()
        c = data[2 + 2 * k].decode()
        out.append(str(count_from(w, 0, c)))
    sys.stdout.write("\n".join(out) + "\n")


main()
