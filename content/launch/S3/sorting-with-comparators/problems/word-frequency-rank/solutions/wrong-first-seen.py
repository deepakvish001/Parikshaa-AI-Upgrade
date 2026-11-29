import sys

# Bug: the counts are right, but ties are settled by first appearance in the text (the dict
# keeps insertion order and the sort is stable) instead of dictionary order.
data = sys.stdin.buffer.read().split()
n = int(data[0])
count = {}
for t in data[1:1 + n]:
    w = t.decode()
    count[w] = count.get(w, 0) + 1
pairs = sorted(count.items(), key=lambda p: -p[1])
sys.stdout.write("\n".join(f"{w} {c}" for w, c in pairs) + "\n")
