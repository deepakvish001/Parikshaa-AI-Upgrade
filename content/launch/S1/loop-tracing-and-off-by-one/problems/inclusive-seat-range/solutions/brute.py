# Walks the whole row from seat 1 up to seat l and keeps only the seats that are not before f.
# More work than needed (it also looks at the seats 1 to f - 1), but each step is very simple.
import sys

data = sys.stdin.read().split()
f = int(data[0])
l = int(data[1])
count = 0
total = 0
seat = 1
while seat <= l:
    if seat >= f:
        count += 1
        total += seat
    seat += 1
print(str(count) + " " + str(total))
