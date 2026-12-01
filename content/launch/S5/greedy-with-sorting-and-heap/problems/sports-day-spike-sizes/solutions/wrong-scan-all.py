import sys


def most_runners(lo, hi, sizes):
    # Correct but slow: sizes from small to large; for each size, scan every runner still without
    # spikes and give the pair to the fitting one whose range ends first. O(n * m): about
    # 9 * 10^8 checks for 30000 runners and 30000 pairs.
    n = len(lo)
    done = [False] * n
    matched = 0
    for s in sorted(sizes):
        best = -1
        for i in range(n):
            if not done[i] and lo[i] <= s <= hi[i] and (best < 0 or hi[i] < hi[best]):
                best = i
        if best >= 0:
            done[best] = True
            matched += 1
    return matched


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    lo = [0] * n
    hi = [0] * n
    for i in range(n):
        lo[i] = int(data[pos])
        hi[i] = int(data[pos + 1])
        pos += 2
    sizes = [int(x) for x in data[pos:pos + m]]
    pos += m
    out.append(str(most_runners(lo, hi, sizes)))
sys.stdout.write("\n".join(out) + "\n")
