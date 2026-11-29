# Walks through the birthdays 1, 2, ..., age and notes when the 18th birthday has come.
import sys

age = int(sys.stdin.read().split()[0])
grown_up = False
for year in range(1, age + 1):
    if year == 18:
        grown_up = True
if grown_up:
    print("Can vote")
else:
    print("Cannot vote yet")
