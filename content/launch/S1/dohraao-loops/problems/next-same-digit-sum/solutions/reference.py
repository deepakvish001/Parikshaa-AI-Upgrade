import sys

data = sys.stdin.read().split()
n = int(data[0])                          # viz: read
target = 0
x = n                                     # a copy: the digit loop destroys it
while x > 0:
    target += x % 10
    x //= 10
m = n + 1                                 # viz: target
while True:
    s = 0
    x = m                                 # a copy of m, so m itself stays safe
    while x > 0:
        s += x % 10
        x //= 10
    if s == target:                       # viz: check
        break
    m += 1
print(m)                                  # viz: answer
