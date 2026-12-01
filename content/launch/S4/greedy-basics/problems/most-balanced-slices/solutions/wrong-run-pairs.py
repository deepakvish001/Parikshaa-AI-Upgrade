import sys

# Tempting wrong greedy: "a piece is a run of one letter followed by a run of the other", so it
# cuts after every second run. On LLRLRR the runs are LL R L RR, and it cuts LLR | LRR: 2 pieces,
# but LLR has 2 L and 1 R. The only correct cut is the whole tape, 1 piece.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
runs = []
for i in range(n):
    if i == 0 or s[i] != s[i - 1]:
        runs.append(1)
    else:
        runs[-1] += 1
sizes = []
for j in range(0, len(runs), 2):
    sizes.append(sum(runs[j:j + 2]))
print(len(sizes))
print(" ".join(map(str, sizes)))
