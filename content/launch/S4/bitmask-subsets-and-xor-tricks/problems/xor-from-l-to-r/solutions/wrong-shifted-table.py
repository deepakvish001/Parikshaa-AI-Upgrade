import sys

# Mistake: the mod-4 table is shifted by 1 place. The learner listed the cycle starting from
# n = 1 (1, n + 1, 0, n) but looked it up with n mod 4, so every value lands 1 place off.


def xor_upto(n):
    return [1, n + 1, 0, n][n % 4]


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(xor_upto(r) ^ xor_upto(l - 1)))
sys.stdout.write("\n".join(out) + "\n")
