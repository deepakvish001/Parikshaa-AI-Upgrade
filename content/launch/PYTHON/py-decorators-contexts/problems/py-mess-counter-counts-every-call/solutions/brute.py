import sys

rows = sys.stdin.read().split("\n")
plates = 0
curries = 0
for row in rows[1:int(rows[0]) + 1]:
    part = row.split()
    if part[0] == "P":
        plates += 1
        print("plate for roll " + part[1])
    elif part[0] == "C":
        curries += 1
        if part[2] == "0":
            print("no curry")
        else:
            print("curry " + part[2] + " for roll " + part[1])
    else:
        print(plates, curries)
print(plates, curries)
