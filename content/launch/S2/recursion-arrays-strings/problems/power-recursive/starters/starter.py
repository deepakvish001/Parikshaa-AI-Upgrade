import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


def pow_mod(b, e):
    # Return b^e % MOD for 0 <= b < MOD, using recursion (no loop, no built-in pow).
    # Base case: e == 0. Recursive case: b * pow_mod(b, e - 1) % MOD.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        b = int(data[1 + 2 * k])
        e = int(data[2 + 2 * k])
        # TODO: b can be negative. Map it into 0 .. MOD - 1 here, before the call.
        out.append(str(pow_mod(b, e)))
    sys.stdout.write("\n".join(out) + "\n")


main()
