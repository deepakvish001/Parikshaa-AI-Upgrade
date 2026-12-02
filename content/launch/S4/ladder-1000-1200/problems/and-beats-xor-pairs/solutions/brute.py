import sys

# Plainly correct: try every pair i < j and compare the AND with the XOR directly.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ans = 0
    for i in range(n):
        for j in range(i + 1, n):
            if (a[i] & a[j]) >= (a[i] ^ a[j]):
                ans += 1
    print(ans)
