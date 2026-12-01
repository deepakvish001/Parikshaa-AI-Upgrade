import sys

# Plainly correct: for every id that appears anywhere, look for it in each register with a plain
# linear search, and keep it when 2 or 3 registers have it.
data = sys.stdin.read().split()
pos = 0
regs = []
for _ in range(3):
    k = int(data[pos])
    pos += 1
    regs.append([int(x) for x in data[pos:pos + k]])
    pos += k
ans = []
for v in sorted(set(regs[0] + regs[1] + regs[2])):
    if (v in regs[0]) + (v in regs[1]) + (v in regs[2]) >= 2:
        ans.append(v)
print(len(ans))
if ans:
    print(" ".join(map(str, ans)))
