import sys

# Brute force: build the answer by joining strings, one character at a time.
data = sys.stdin.read().split()
s, x, y = data[0], data[1], data[2]
result = ""
for ch in s:
    if ch == x:
        result = result + y
    else:
        result = result + ch
print(result)
