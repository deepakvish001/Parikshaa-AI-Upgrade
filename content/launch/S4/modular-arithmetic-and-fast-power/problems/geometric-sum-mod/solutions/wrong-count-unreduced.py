import sys

# Mistake: for r = 1 mod M it prints n + 1 without taking it mod M. With n up to 10^18 the count of
# terms is far above M, so the printed number is not a remainder.
M = 1000000007
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    r, n = int(data[1 + 2 * i]) % M, int(data[2 + 2 * i])
    if r == 1:
        ans = n + 1
    else:
        ans = (pow(r, n + 1, M) - 1) * pow(r - 1, M - 2, M) % M
    out.append(str(ans))
sys.stdout.write("\n".join(out) + "\n")
