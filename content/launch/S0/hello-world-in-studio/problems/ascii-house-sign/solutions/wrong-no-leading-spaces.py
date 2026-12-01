import sys

h = int(sys.stdin.read().split()[0])
print("/\\")          # the spaces at the start of the roof lines are left out
print("/  \\")
print("/    \\")
print("/______\\")
print("| " + str(h) + "  |")
print("|______|")
