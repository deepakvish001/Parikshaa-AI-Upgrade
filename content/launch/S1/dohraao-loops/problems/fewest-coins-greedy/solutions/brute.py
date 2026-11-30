# The literal cashier: hand over one note at a time. While the biggest note still fits, give it
# and take it off the amount; when it no longer fits, move to the next smaller note.
import sys

a = int(sys.stdin.read().split()[0])
count = 0
d = 2000
while d > 0:
    while a >= d:
        a -= d
        count += 1
    if d == 2000:
        d = 500
    elif d == 500:
        d = 200
    elif d == 200:
        d = 100
    elif d == 100:
        d = 50
    elif d == 50:
        d = 20
    elif d == 20:
        d = 10
    elif d == 10:
        d = 5
    elif d == 5:
        d = 2
    elif d == 2:
        d = 1
    else:
        d = 0
print(count)
