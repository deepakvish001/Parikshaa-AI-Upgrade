import sys

# Mistake: answers f(r) ^ f(l), the habit of "both ends". f(l) already holds l, so l is
# cancelled out of the answer: this is the XOR of l + 1 .. r.


def xor_upto(n):
    return [n, 1, n + 1, 0][n % 4]


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(xor_upto(r) ^ xor_upto(l)))
sys.stdout.write("\n".join(out) + "\n")
