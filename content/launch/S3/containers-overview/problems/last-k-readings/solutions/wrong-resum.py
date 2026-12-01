import sys

# Bug: no running sum. After every reading it adds up the whole window again: about n * k
# additions, 5 * 10^9 for n = k = 10^5. Correct, but far too slow.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for i in range(n):
    s = 0
    for j in range(max(0, i - k + 1), i + 1):
        s += a[j]
    out.append(s)
sys.stdout.write("\n".join(map(str, out)) + "\n")
