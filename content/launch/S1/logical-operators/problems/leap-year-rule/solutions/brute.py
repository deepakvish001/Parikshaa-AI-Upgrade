# No logical operators: nested ifs ask the 3 questions from the most special case down.
import sys

y = int(sys.stdin.read().split()[0])
if y % 400 == 0:
    print("LEAP")
else:
    if y % 100 == 0:
        print("NOT LEAP")
    else:
        if y % 4 == 0:
            print("LEAP")
        else:
            print("NOT LEAP")
