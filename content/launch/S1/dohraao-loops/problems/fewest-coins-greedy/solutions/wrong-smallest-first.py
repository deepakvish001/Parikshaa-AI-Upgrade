import sys

a = int(sys.stdin.read().split()[0])
count = 0
for k in range(1, 11):
    if k == 1:              # the list runs from the smallest coin up, so 1 rupee takes everything
        d = 1
    elif k == 2:
        d = 2
    elif k == 3:
        d = 5
    elif k == 4:
        d = 10
    elif k == 5:
        d = 20
    elif k == 6:
        d = 50
    elif k == 7:
        d = 100
    elif k == 8:
        d = 200
    elif k == 9:
        d = 500
    else:
        d = 2000
    count += a // d
    a = a % d
print(count)
