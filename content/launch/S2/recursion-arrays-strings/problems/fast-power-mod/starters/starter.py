import sys

sys.setrecursionlimit(20000)


def fast_pow(b, e, m):
    # Return b^e % m for 0 <= b < m by fast power (recursion, no loop, no built-in pow).
    # Base case: e == 0. Recursive case: half = fast_pow(b, e // 2, m) ONCE, square it,
    # and multiply by b once more if e is odd. Take % m after every product.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        b = int(data[1 + 3 * k])
        e = int(data[2 + 3 * k])
        m = int(data[3 + 3 * k])
        # TODO: b can be up to 10^18. Reduce it mod m here, before the call.
        out.append(str(fast_pow(b, e, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
