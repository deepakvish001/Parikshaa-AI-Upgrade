import sys


# Write make_tank(capacity, level) here. It returns (pour, draw, read).
def make_tank(capacity, level):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    tanks = []
    for row in rows[1:int(rows[0]) + 1]:
        words = row.split()
        if words[0] == "new":
            capacity, start = int(words[1]), int(words[2])
            tanks.append((capacity, make_tank(capacity, start)))
            print("tank", len(tanks), tanks[-1][1][2]())
        elif words[0] == "copy":
            capacity, (_, _, read) = tanks[int(words[1]) - 1]
            tanks.append((capacity, make_tank(capacity, read())))
            print("tank", len(tanks), tanks[-1][1][2]())
        else:
            pour, draw, read = tanks[int(words[1]) - 1][1]
            if words[0] == "read":
                print(read())
            else:
                moved = (pour if words[0] == "pour" else draw)(int(words[2]))
                print(moved, read())


main()
