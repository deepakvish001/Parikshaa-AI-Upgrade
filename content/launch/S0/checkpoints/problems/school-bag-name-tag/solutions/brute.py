import sys


data = sys.stdin.read().split()
cls, sec, roll = data[0], data[1], data[2]
print("".join([cls, "-", sec, "/", roll]))
print(", ".join([" ".join(["Class", cls]), " ".join(["Section", sec]), " ".join(["Roll", roll])]))
