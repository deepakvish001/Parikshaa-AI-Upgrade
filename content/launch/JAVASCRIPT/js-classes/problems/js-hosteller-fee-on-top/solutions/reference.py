import sys


def main():
    d = sys.stdin.read().split("\n")
    n, q = map(int, d[0].split())
    people = []
    for i in range(1, n + 1):
        w = d[i].split()
        people.append({"name": w[1], "tuition": int(w[2]), "room": w[3] if w[0] == "hostel" else None, "meals": 0, "paid": 0})
    levy = 0

    def due(s):
        return s["tuition"] + levy + 40 * s["meals"] - s["paid"]

    for i in range(n + 1, n + 1 + q):
        w = d[i].split()
        if w[0] == "levy":
            levy += int(w[1])
            continue
        s = people[int(w[1]) - 1]
        if w[0] == "eat":
            s["meals"] += int(w[2])
        elif w[0] == "pay":
            s["paid"] += int(w[2])
        else:
            tail = "" if s["room"] is None else " room " + s["room"]
            print(s["name"] + tail + " | " + str(due(s)))
    print(sum(due(s) for s in people))


main()
