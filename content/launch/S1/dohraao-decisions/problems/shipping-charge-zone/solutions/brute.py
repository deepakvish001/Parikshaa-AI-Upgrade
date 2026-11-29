# Looks the zone up in a table, then packs the parcel 500 g at a time:
# the first 500 g are free, and every further box of up to 500 g costs 10 rupees.
import sys

data = sys.stdin.read().split()
z, g = data[0], int(data[1])
table = {"A": 40, "B": 60, "C": 90}
if z not in table:
    print("INVALID")
else:
    charge = table[z]
    covered = 500
    while covered < g:
        covered += 500
        charge += 10
    print(charge)
