import sys

data = sys.stdin.read().split()
b = int(data[0])
x = int(data[1])
value = 0
place = 1
while x > 0:
    d = x % 10
    value = value + d * place
    place = place * 10          # copied from the base 10 habit: the place should grow by b, not 10
    x = x // 10
print(value)
