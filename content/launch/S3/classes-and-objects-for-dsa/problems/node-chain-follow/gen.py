# Args: seed n mode. Prints one test: "n h", then n lines "value next".
# The chain from h never visits a card twice. Cards off the chain point anywhere (0..n).
# Modes:
#   small - n small, a chain of random length, values 0..99 (brute can check it)
#   line  - one chain through all n cards in random order, values 0..9 (n = 10^5 stays under 1 MiB)
#   seq   - the chain 1 -> 2 -> ... -> n, head 1, values 0..9
#   rev   - the chain n -> n - 1 -> ... -> 1, head n, values 0..9
#   short - a chain of 1..5 cards, all other cards off the chain, values 0..9
#   big   - one chain through all n cards in random order, values up to 10^9 (keep n <= 55000)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "line"
rng = random.Random(seed)

top = {"small": 99, "big": 10 ** 9}.get(mode, 9)
value = [rng.randint(0, top) for _ in range(n + 1)]
nxt = [0] * (n + 1)
if mode == "seq":
    chain = list(range(1, n + 1))
elif mode == "rev":
    chain = list(range(n, 0, -1))
else:
    order = list(range(1, n + 1))
    rng.shuffle(order)
    if mode == "small":
        k = rng.randint(1, n)
    elif mode == "short":
        k = rng.randint(1, min(5, n))
    else:
        k = n
    chain = order[:k]
for a, b in zip(chain, chain[1:]):
    nxt[a] = b
nxt[chain[-1]] = 0
on_chain = set(chain)
for i in range(1, n + 1):
    if i not in on_chain:
        nxt[i] = rng.randint(0, n)
lines = [f"{n} {chain[0]}"]
for i in range(1, n + 1):
    lines.append(f"{value[i]} {nxt[i]}")
print("\n".join(lines))
