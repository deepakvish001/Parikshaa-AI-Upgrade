import sys

d = sys.stdin.read().split()
n = int(d[0])
for i in range(n):
    name, seat, fare = d[1 + 3 * i:4 + 3 * i]
    while len(name) < 10:
        name += "."
    seat = str(int(seat))
    while len(seat) < 4:
        seat = "0" + seat
    fare = "%.2f" % float(fare)
    while len(fare) < 9:
        fare = "*" + fare
    print(name + "|" + seat + "|" + fare)
print("tickets", n)
