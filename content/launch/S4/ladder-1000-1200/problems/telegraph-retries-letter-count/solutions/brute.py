import sys

# Plainly correct: replay every try letter by letter and count each tap.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    s = data[pos + 2]
    p = [int(x) for x in data[pos + 3:pos + 3 + m]]
    pos += 3 + m
    total = [0] * 26
    for length in p + [n]:  # the failed tries, then the final full try
        for k in range(length):
            total[ord(s[k]) - 97] += 1
    out.append(" ".join(map(str, total)))
print("\n".join(out))
