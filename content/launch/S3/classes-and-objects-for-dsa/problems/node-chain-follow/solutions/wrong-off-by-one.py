import sys

# Bug: stores card i at index i - 1 and starts at h - 1 correctly, but follows the link as
# cur = next without the - 1. From the second card on it reads the card after the right one.
# The guards stop it from running off the list or forever, so it does not crash: it prints wrong cards.
data = sys.stdin.buffer.read().split()
n, h = int(data[0]), int(data[1])
value = [int(data[2 * i]) for i in range(1, n + 1)]
nxt = [int(data[2 * i + 1]) for i in range(1, n + 1)]
out = []
cur = h - 1
steps = 0
while steps <= n:
    out.append(value[cur])
    steps += 1
    if nxt[cur] == 0:
        break
    cur = nxt[cur]
    if cur >= n:
        break
sys.stdout.write(" ".join(map(str, out)) + "\n")
