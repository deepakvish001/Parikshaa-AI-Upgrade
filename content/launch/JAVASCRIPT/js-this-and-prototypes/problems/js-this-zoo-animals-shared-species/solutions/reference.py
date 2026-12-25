import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    sound = {1: "roar", 2: "pihu", 3: "toot"}
    meal = {1: 7, 2: 2, 3: 20, 4: 3}
    animals = []
    for line in data[1:q + 1]:
        p = line.split()
        x = int(p[1])
        if p[0] == "1":
            animals.append({"kind": x, "name": p[2], "eaten": 0, "diet": None})
            print("animal", len(animals))
        elif p[0] == "4":
            sound[x] = p[2]
            print("new sound")
        else:
            a = animals[x - 1]
            if p[0] == "2":
                a["eaten"] += meal[a["kind"]] if a["diet"] is None else a["diet"]
                print(a["name"], "ate", a["eaten"])
            elif p[0] == "3":
                kind = a["kind"]
                if kind == 4 and 4 not in sound:
                    kind = 1
                print(a["name"], sound[kind], 2 if a["diet"] is None else 3)
            else:
                a["diet"] = int(p[2])
                print("new diet")


main()
