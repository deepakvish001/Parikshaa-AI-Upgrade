import sys

# Plainly correct: count every card in a list of counters, then list the cards counted twice.
data = sys.stdin.read().split()
n = int(data[0])
count = [0] * (n + 1)
for x in data[1:1 + n]:
    count[int(x)] += 1
twice = [v for v in range(1, n + 1) if count[v] == 2]
print(" ".join(map(str, twice)) if twice else "NONE")
