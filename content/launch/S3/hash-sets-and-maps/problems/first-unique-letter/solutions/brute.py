import sys

# Plainly correct: for each position, count that letter over the whole name by hand.
# The first position whose letter is counted exactly once is the answer. O(L^2) per name.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for t in range(q):
    s = data[1 + t]
    ans = -1
    for i in range(len(s)):
        times = 0
        for j in range(len(s)):
            if s[j] == s[i]:
                times += 1
        if times == 1:
            ans = i + 1
            break
    lines.append(str(ans))
print("\n".join(lines))
