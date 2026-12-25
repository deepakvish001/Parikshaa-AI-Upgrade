import sys

data = sys.stdin.read().split("\n")
takes = {}
for row in data[1:1 + int(data[0])]:
    place, *v = row.split("|")
    takes[place] = takes.get(place, 0) + 1
    if place in ("1", "2"):
        text = "scene " + v[0] + " shot " + v[1]
    elif place == "3":
        text = r"C:\reels\new\take_" + v[0]
    elif place == "4":
        text = r"\n marks a new line, " + v[0]
    elif place == "5":
        text = "cut!"
    else:
        text = "".join(v)
    print("take " + str(takes[place]) + " | " + text)
