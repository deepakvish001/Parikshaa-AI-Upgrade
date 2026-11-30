import sys

# Brute force: for each test case, build the list of passing marks and print its length.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, p = int(data[pos]), int(data[pos + 1])
    marks = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    passed = [m for m in marks if m >= p]
    print(len(passed))
