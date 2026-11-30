import sys

sys.setrecursionlimit(20000)

MOD = 998244353

frames = 0


def fast_pow(b, e):
    # fast_pow calls itself only once, so every call is one frame deeper: calls = depth.
    global frames
    frames += 1
    # Base case: b^0 = 1. This is a frame too.
    if e == 0:
        return 1  # viz: base
    # Leap of faith: half = b^(e // 2) % MOD. Call ONCE, then square.
    half = fast_pow(b, e // 2)
    result = half * half % MOD
    # e odd: e = 2 * (e // 2) + 1, so one more b.
    if e % 2 == 1:
        result = result * b % MOD
    return result  # viz: back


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
        out.append(f"{value} {frames}")  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
