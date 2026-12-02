import sys

# Mistake: the walk starts at 2 * d, copied from the prime sieve habit of "skip p itself".
# Here d IS a divisor of d, so every number loses its largest divisor, itself.
data = sys.stdin.buffer.read().split()
q = int(data[0])
xs = [int(t) for t in data[1:1 + q]]
m = max(xs)
cnt = [0] * (m + 1)
sig = [0] * (m + 1)
for d in range(1, m + 1):
    for k in range(2 * d, m + 1, d):
        cnt[k] += 1
        sig[k] += d
sys.stdout.write("\n".join(f"{cnt[x]} {sig[x]}" for x in xs) + "\n")
