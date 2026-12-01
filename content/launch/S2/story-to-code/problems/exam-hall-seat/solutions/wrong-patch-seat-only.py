import sys


# Wrong: uses roll // s without the - 1 shift, sees that the last student of a hall
# gets seat 0 and patches the seat to s, but forgets that the hall is then one too big.
def hall_and_seat(roll, s):
    hall = roll // s + 1
    seat = roll % s
    if seat == 0:
        seat = s
    return hall, seat


data = sys.stdin.buffer.read().split()
h, s, q = int(data[0]), int(data[1]), int(data[2])
out = []
for i in range(q):
    hall, seat = hall_and_seat(int(data[3 + i]), s)
    out.append(f"{hall} {seat}")
print("\n".join(out))
