import sys

# Bug: gives plot i to the elder son instead of to the school: it compares plots 1..i with
# plots i+1..n, so the plot in the middle is counted on the left side.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + a[i - 1]
answer = -1
for i in range(1, n + 1):
    if pre[i] == pre[n] - pre[i]:
        answer = i
        break
print(answer)
