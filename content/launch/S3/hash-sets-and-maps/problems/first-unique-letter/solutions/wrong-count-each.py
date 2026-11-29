import sys

# Bug: for every position it calls s.count(letter), which walks the whole name again. Each answer is
# right, but a name of 5 * 10^5 letters whose only unique letter is the last one costs about
# 2.5 * 10^11 steps.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(q):
    s = data[1 + t]
    ans = -1
    for i in range(len(s)):
        if s.count(s[i:i + 1]) == 1:
            ans = i + 1
            break
    out.append(ans)
sys.stdout.write("\n".join(map(str, out)) + "\n")
