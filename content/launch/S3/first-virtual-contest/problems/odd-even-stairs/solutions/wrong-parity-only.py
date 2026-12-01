import sys

# Contest mistake: sees "odd jumps" and checks only that n and k have the same parity,
# forgetting that k jumps cannot go below step k or above step 3k.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    out.append("YES" if (n - k) % 2 == 0 else "NO")
sys.stdout.write("\n".join(out) + "\n")
