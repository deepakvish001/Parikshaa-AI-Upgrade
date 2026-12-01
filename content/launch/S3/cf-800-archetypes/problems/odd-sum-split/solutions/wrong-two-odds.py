import sys

# Guess: "each group needs 1 odd card, so 2 odd cards are enough". It forgets that the
# number of odd cards must also be even: 3 odd cards make an odd total.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    odd = sum(1 for x in a if x % 2 != 0)
    out.append("YES" if odd >= 2 else "NO")
sys.stdout.write("\n".join(out) + "\n")
