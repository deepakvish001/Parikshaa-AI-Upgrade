import sys

# Mistake: MOD = 1e9 + 7. In Python that is a float, so every value in the loop becomes a float.
# Products near 10^18 lose their last digits (a float keeps about 16), and the output looks like
# "235.0" instead of "235".
MOD = 1e9 + 7


def power(base, e):
    result = 1
    while e > 0:
        if e % 2 == 1:
            result = result * base % MOD
        base = base * base % MOD
        e //= 2
    return result


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    n = int(data[1 + i])
    out.append(str((power(26, n) - power(21, n) + MOD) % MOD))
sys.stdout.write("\n".join(out) + "\n")
