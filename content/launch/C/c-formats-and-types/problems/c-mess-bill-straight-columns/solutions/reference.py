import sys

data = sys.stdin.read().split()
for i in range(int(data[0])):
    room, name, amount = data[1 + 3 * i:4 + 3 * i]
    sign = "+" if int(amount) >= 0 else "-"
    print("|" + room.rjust(4, "0") + "|" + name.ljust(10) + "|" + (sign + str(abs(int(amount)))).rjust(7) + "|")
