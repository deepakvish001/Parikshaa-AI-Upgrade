import sys

lines = sys.stdin.read().split("\n")
for line in lines[1:int(lines[0]) + 1]:
    p = [int(x) for x in line.split()]
    rate, fee = 7, 2
    if p[0] in (2, 4, 5):
        rate = p[2]
    if p[0] == 3:
        fee = p[2]
    if p[0] in (4, 5):
        fee = p[3]
    print(p[1] * rate + fee)
