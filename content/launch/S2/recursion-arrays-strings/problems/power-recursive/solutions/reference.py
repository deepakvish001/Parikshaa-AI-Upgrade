import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


def pow_mod(b, e):
    # b^e % MOD for 0 <= b < MOD, with one call per step of e.
    # Base case: b^0 = 1.
    if e == 0:
        return 1  # viz: base
    # Leap of faith: pow_mod(b, e - 1) is b^(e - 1) % MOD. Multiply by b once more, then take %.
    rest = pow_mod(b, e - 1)  # viz: back
    return b * rest % MOD


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        b = int(data[1 + 2 * k])
        e = int(data[2 + 2 * k])
        # Map a negative b into 0 .. MOD - 1 first (in Python % already does it; C++ and Java need + MOD).
        b = (b % MOD + MOD) % MOD
        answer = pow_mod(b, e)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
