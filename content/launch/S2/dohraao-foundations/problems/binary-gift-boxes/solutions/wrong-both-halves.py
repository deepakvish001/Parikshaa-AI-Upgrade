import sys

sys.setrecursionlimit(20000)


# Wrong (too slow): splits every single box by recursion, both halves every time,
# without noticing that equal boxes repeat. A box of 10^18 makes about 2 * 10^18 calls.
def split(s, seen):
    if s not in seen:
        seen.append(s)
    if s == 1:
        return
    split(s // 2, seen)
    split((s + 1) // 2, seen)


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    seen = []
    split(int(data[k]), seen)
    out.append(str(len(seen)))
sys.stdout.write("\n".join(out) + "\n")
