import sys

d = int(sys.stdin.read().split()[0])
w = d / 7          # in Python "/" keeps the decimal part: 45 / 7 is 6.428571428571429
left = d % 7
print(w, left)
