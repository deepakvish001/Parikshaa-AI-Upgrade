import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])
count = 0
for i in range(a, b + 1):
    t = i
    rev = 0
    while t > 0:
        rev = rev * 10 + t % 10
        t = t // 10
    if i >= 10 and rev == i:    # thinks a palindrome needs at least 2 digits: 1 to 9 are left out
        count = count + 1
print(count)
