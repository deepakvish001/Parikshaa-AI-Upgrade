import sys


tape, tune = sys.stdin.read().split()
sides = (tape, tape[::-1])
at = pieces = 0
while at < len(tune):
    longest = 0
    for side in sides:
        for start in range(len(side)):
            length = 0
            while start + length < len(side) and at + length < len(tune) and side[start + length] == tune[at + length]:
                length += 1
            if length > longest:
                longest = length
    if longest == 0:
        print(-1)
        sys.exit()
    at += longest
    pieces += 1
print(pieces)
