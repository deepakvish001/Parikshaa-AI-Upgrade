import sys

rows = sys.stdin.read().split("\n")
names = {"value": "ValueError", "key": "KeyError"}
for row in rows[1:int(rows[0]) + 1]:
    part = row.split()
    kind, rooms = part[0], part[2:]
    for r in rooms:
        print("enter " + r)
        print("inside " + r)
    print("study")
    for i in range(len(rooms) - 1, -1, -1):
        if kind == "ok":
            print("exit " + rooms[i] + " clean")
            if i > 0:
                print("back from " + rooms[i])
        else:
            print("exit " + rooms[i] + " " + names[kind])
    if kind != "ok":
        print("caught " + names[kind])
