import sys

# Brute force: for each query, walk the word from the start and count positions 1, 2, 3, ...
data = sys.stdin.read().split()
s = data[0]
q = int(data[1])
out = []
for k in range(q):
    i = int(data[2 + k])
    answer = "OUT"
    pos = 0
    for ch in s:
        pos += 1
        if pos == i:
            answer = ch
            break
    out.append(answer)
print("\n".join(out))
