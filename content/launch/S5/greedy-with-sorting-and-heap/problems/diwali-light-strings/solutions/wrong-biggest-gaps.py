import sys


def shortest_string(pos, k):
    # Wrong: cuts the sorted row at its k - 1 biggest gaps and returns the longest block.
    # That minimises the TOTAL length of the strings, not the longest one: on evenly spaced
    # houses with one slightly bigger gap at the end, it leaves one huge block.
    xs = sorted(pos)
    gaps = sorted(range(len(xs) - 1), key=lambda i: xs[i + 1] - xs[i], reverse=True)[:k - 1]
    longest = 0
    first = 0
    for c in sorted(gaps):
        longest = max(longest, xs[c] - xs[first])
        first = c + 1
    return max(longest, xs[-1] - xs[first])


data = sys.stdin.buffer.read().split()
t = int(data[0])
p = 1
out = []
for _ in range(t):
    n, k = int(data[p]), int(data[p + 1])
    p += 2
    pos = [int(x) for x in data[p:p + n]]
    p += n
    out.append(str(shortest_string(pos, k)))
sys.stdout.write("\n".join(out) + "\n")
