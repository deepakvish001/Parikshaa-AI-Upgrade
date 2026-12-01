import sys

# Bug: the second level adds 1 for every book in the list, not for every different id. An id with
# count c is then added c times, so the line for c says c * m instead of m.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = data[1:1 + n]
cnt = {}
for x in a:
    cnt[x] = cnt.get(x, 0) + 1
fof = {}
for x in a:
    c = cnt[x]
    fof[c] = fof.get(c, 0) + 1
out = [f"{c} {fof[c]}" for c in sorted(fof)]
sys.stdout.write("\n".join(out) + "\n")
