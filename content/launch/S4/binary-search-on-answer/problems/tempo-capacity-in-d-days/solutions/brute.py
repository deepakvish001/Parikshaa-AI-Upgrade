import sys

# Plainly correct: try every capacity from the heaviest parcel upwards, load greedily in order,
# and print the first capacity that needs at most d days. sum(w) always works, so the loop stops.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]


def days_at(cap):
    days, load = 1, 0
    for x in w:
        if load + x > cap:
            days, load = days + 1, x
        else:
            load += x
    return days


cap = max(w)
while days_at(cap) > d:
    cap += 1
print(cap)
