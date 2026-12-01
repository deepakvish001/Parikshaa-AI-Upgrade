import sys

# Bug: compares only the i-th bus of route A with the i-th bus of route B, as if the 2 lists were
# matched by position. The closest buses can sit at very different positions in the 2 lists.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
print(min(abs(a[i] - b[i]) for i in range(min(n, m))))
