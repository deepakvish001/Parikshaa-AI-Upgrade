# No loop at all: the 3 tries are written out by hand, one block each.
# It is the most literal reading of the rules, but every extra try would need another copied block.
import sys

data = sys.stdin.read().split()
p = int(data[0])
a = int(data[1])
if a == p:
    print("OPEN 1")
else:
    a = int(data[2])
    if a == p:
        print("OPEN 2")
    else:
        a = int(data[3])
        if a == p:
            print("OPEN 3")
        else:
            print("BLOCKED")
