import sys

data = sys.stdin.read().split()
n = int(data[0])                          # viz: read
steps = 0
while n != 6174:
    big = 0
    for d in range(9, -1, -1):            # digits from 9 down to 0
        c = 0                             # how many of the 4 digits are d
        m = n
        for i in range(4):                # always 4 digits, so leading zeros count too
            if m % 10 == d:
                c += 1
            m //= 10
        for j in range(c):
            big = big * 10 + d
    small = 0
    for d in range(10):                   # digits from 0 up to 9
        c = 0
        m = n
        for i in range(4):
            if m % 10 == d:
                c += 1
            m //= 10
        for j in range(c):
            small = small * 10 + d
    n = big - small
    steps += 1                            # viz: step
print(steps)                              # viz: answer
