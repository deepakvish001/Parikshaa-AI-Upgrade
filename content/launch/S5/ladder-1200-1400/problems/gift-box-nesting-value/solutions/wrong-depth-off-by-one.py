import sys

# Wrong: uses the "sum over empty boxes" view, but gives an empty box the weight 2^depth where
# depth counts the box itself. An empty box on the table is then worth 2 instead of 1, and every
# answer comes out doubled.
MOD = 1_000_000_007
s = sys.stdin.read().split()[0]
depth = 0
total = 0
for i, ch in enumerate(s):
    if ch == "(":
        depth += 1
    else:
        if s[i - 1] == "(":
            total = (total + pow(2, depth, MOD)) % MOD
        depth -= 1
print(total)
