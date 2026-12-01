import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    v = 0  # the true value mod MOD, always in 0..MOD - 1
    out = []
    for i in range(q):
        op = data[1 + 2 * i].decode()
        x = int(data[2 + 2 * i])
        r = x % MOD  # reduce x first: now 0 <= r < MOD
        if op == "+":
            v = (v + r) % MOD  # viz: add
        elif op == "-":
            v = (v - r + MOD) % MOD  # viz: sub
        else:
            v = v * r % MOD  # viz: mul
        out.append(v)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
