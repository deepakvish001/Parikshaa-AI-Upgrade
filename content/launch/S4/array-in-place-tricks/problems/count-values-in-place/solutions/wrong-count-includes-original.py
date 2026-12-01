import sys

# Bug: reads the count as a[v] // n. The cell still holds its own original value (1..n), and
# when that value is n it adds 1 more to the count of that ward.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(n):
    a[(a[i] - 1) % n] += n
sys.stdout.write(" ".join(str(a[v] // n) for v in range(n)) + "\n")
