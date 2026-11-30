import sys


# Wrong: thinks "km 3 to 10" means km - 3 paid km, so every ride of 3 km or more
# is charged one km too few (a 3 km ride costs 30, not 45).
def fare(km):
    if km <= 2:
        return 30
    if km <= 10:
        return 30 + (km - 3) * 15
    return 30 + 7 * 15 + (km - 10) * 12


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    out.append(str(fare(int(data[k]))))
print("\n".join(out))
