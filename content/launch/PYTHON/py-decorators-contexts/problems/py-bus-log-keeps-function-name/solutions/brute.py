import sys

rows = sys.stdin.read().split("\n")
helps = {"F": "fare: price of a ride in rupees", "S": "seat: label of a seat in the bus"}
for row in rows[1:int(rows[0]) + 1]:
    part = row.split()
    if part[0] == "H":
        print(helps[part[1]])
    elif part[0] == "F":
        km = int(part[1])
        print("-> fare(" + str(km) + ")")
        if km < 0:
            print("!! fare")
            print("rejected")
        else:
            print("<- fare " + str(10 + 2 * km))
    else:
        r, c = int(part[1]), int(part[2])
        print("-> seat(" + str(r) + ", " + str(c) + ")")
        if r == 0 or c == 0:
            print("!! seat")
            print("rejected")
        else:
            print("<- seat " + str(r) + "ABCD"[c - 1])
