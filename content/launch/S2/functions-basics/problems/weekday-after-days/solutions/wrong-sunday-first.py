import sys


# Wrong: writes the name table starting from Sunday, as on many calendars,
# but in this problem 0 is Monday. Every answer comes out one day early.
def day_name(d):
    if d == 0:
        return "Sunday"
    if d == 1:
        return "Monday"
    if d == 2:
        return "Tuesday"
    if d == 3:
        return "Wednesday"
    if d == 4:
        return "Thursday"
    if d == 5:
        return "Friday"
    return "Saturday"


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    d, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    out.append(day_name((d + k % 7) % 7))
print("\n".join(out))
