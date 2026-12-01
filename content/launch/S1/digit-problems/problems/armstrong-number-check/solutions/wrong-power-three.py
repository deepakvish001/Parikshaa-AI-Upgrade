import sys

data = sys.stdin.read().split()
n = int(data[0])
# wrong: remembers "153 = 1 + 125 + 27" and always cubes, instead of using the digit count k
t = n
total = 0
while t > 0:
    d = t % 10
    total = total + d * d * d
    t = t // 10
if total == n:
    print("YES")
else:
    print("NO")
