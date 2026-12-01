import sys

# Plainly correct: for every question, walk the letters l..r and count the vowels.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
s = data[2]
out = []
for k in range(q):
    l, r = int(data[3 + 2 * k]), int(data[4 + 2 * k])
    count = 0
    for j in range(l, r + 1):
        if s[j - 1] in "aeiou":
            count += 1
    out.append(str(count))
print("\n".join(out))
