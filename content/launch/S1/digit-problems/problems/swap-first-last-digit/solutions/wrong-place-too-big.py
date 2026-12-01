import sys

data = sys.stdin.read().split()
n = int(data[0])
k = 0
t = n
while t > 0:
    k = k + 1
    t = t // 10
p = 1
for i in range(k):              # k rounds: p becomes 10^k, one place too big (it should be 10^(k-1))
    p = p * 10
if k == 1:
    ans = n
else:
    first = n // p              # always 0 now
    last = n % 10
    middle = (n % p) // 10
    ans = last * p + middle * 10 + first
print(ans)
