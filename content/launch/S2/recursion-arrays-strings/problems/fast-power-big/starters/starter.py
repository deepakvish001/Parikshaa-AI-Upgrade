import sys

sys.setrecursionlimit(20000)

MOD = 998244353

frames = 0


def fast_pow(b, e):
    # Return b^e % MOD by fast power: half = fast_pow(b, e // 2) ONCE, square it, times b if e is odd.
    # Take % MOD after every product. Base case: e == 0 returns 1.
    # Add 1 to the global frames in every call (the e == 0 call too).
    global frames
    # TODO: your code here
    return 0


def main():
    global frames
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        b = int(data[1 + 2 * k]) % MOD
        e = int(data[2 + 2 * k])
        frames = 0
        value = fast_pow(b, e)
        out.append(f"{value} {frames}")
    sys.stdout.write("\n".join(out) + "\n")


main()
