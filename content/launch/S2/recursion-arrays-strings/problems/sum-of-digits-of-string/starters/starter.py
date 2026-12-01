import sys

sys.setrecursionlimit(20000)


def digit_sum(s, i):
    # Return the sum of the digits s[i], s[i+1], ..., s[len(s) - 1], using recursion (no loop).
    # Base case: i == len(s), nothing left. One character to its digit: ord(s[i]) - ord("0").
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k]
        out.append(str(digit_sum(s, 0)))
    sys.stdout.write("\n".join(out) + "\n")


main()
