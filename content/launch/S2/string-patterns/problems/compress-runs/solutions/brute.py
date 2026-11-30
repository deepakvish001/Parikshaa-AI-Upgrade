import sys

# Brute force: one index and a counter; when the next letter is different (or the word ends), close the run.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for s in data[1:1 + t]:
    r = []
    count = 1
    for k in range(1, len(s) + 1):
        if k < len(s) and s[k] == s[k - 1]:
            count += 1
        else:
            r.append(s[k - 1] + str(count))
            count = 1
    out.append("".join(r))
print("\n".join(out))
