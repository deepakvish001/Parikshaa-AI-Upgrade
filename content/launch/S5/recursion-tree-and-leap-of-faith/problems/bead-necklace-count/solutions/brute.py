import sys

# Brute force: build the necklace N(k) as a string, bead by bead from the rule, and count.
# N(k) has 2^k - 1 beads, so this is only for small k (k <= 20 is about 10^6 beads).


def flip(s):
    out = []
    for c in reversed(s):
        out.append("G" if c == "R" else "R")
    return "".join(out)


data = sys.stdin.read().split()
t = int(data[0])
queries = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(t)]
necklace = {1: "R"}
for k in range(2, max(k for k, p in queries) + 1):
    necklace[k] = necklace[k - 1] + "G" + flip(necklace[k - 1])
out = []
for k, p in queries:
    out.append(str(necklace[k][:p].count("R")))
print("\n".join(out))
