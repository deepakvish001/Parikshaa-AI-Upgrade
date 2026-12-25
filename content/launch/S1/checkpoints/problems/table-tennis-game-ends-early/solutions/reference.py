import sys


data = sys.stdin.read().split()
k = int(data[0])
word = data[1]
a = 0
b = 0
for ch in word:
    if ch == "A":
        a += 1
    else:
        b += 1
    if max(a, b) >= k and abs(a - b) >= 2:  # viz: rally
        break
print(a, b)
