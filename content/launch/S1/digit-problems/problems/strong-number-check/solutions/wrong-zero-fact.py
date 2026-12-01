import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
t = n
while t > 0:
    d = t % 10
    fact = d                    # starts at d and multiplies down: for d = 0 this gives 0! = 0, but 0! is 1
    i = d - 1
    while i >= 1:
        fact = fact * i
        i = i - 1
    total = total + fact
    t = t // 10
print("YES" if total == n else "NO")
