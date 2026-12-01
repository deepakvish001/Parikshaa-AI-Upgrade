import sys


# Wrong: counts only the FULL kilometres after 1500 m (floor), so a ride of 1501 m
# or 2600 m misses the last, partly used kilometre.
def fare_of(d, w):
    km = 0
    if d > 1500:
        km = (d - 1500) // 1000
    late = 0
    if w > 5:
        late = w - 5
    return 30 + 15 * km + late


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for i in range(t):
    out.append(str(fare_of(int(data[1 + 2 * i]), int(data[2 + 2 * i]))))
print(" ".join(out))
