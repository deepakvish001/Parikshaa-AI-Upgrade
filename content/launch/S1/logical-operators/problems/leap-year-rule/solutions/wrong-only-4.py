import sys

y = int(sys.stdin.read().split()[0])
if y % 4 == 0:              # forgets the century rule: 1900 is not a leap year
    print("LEAP")
else:
    print("NOT LEAP")
