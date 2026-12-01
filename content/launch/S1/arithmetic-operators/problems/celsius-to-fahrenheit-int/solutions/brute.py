# Walks along the thermometer from -50 C (which is -58 F): every step of 5 C is a step of 9 F.
import sys

c = int(sys.stdin.read().split()[0])
cel, fah = -50, -58
while cel < c:
    cel += 5
    fah += 9
print(fah)
