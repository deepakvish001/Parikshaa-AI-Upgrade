import sys


def main():
    lines = sys.stdin.read().split("\n")
    people = []
    for k in range(1, int(lines[0]) + 1):
        w = lines[k].split()
        if w[0] == "new":
            people.append([w[1], "veg", []])
        elif w[0] == "plan":
            people.append([w[1], w[2], []])
        elif w[0] == "past":
            people.append([w[1], "veg", [int(v) for v in w[3:]]])
        elif w[0] == "add":
            people[int(w[1]) - 1][2].append(int(w[2]))
        elif w[0] == "copy":
            old = people[int(w[1]) - 1]
            people.append([old[0], old[1], old[2][:]])
        elif w[0] == "same":
            print("yes" if people[int(w[1]) - 1] == people[int(w[2]) - 1] else "no")
        else:
            name, plan, orders = people[int(w[1]) - 1]
            print("Diner(name='%s', plan='%s', orders=%s) %d" % (name, plan, orders, sum(orders)))


main()
