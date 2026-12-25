import sys


def better(a, b):
    if a["gold"] + a["silver"] + a["bronze"] != b["gold"] + b["silver"] + b["bronze"]:
        return a["gold"] + a["silver"] + a["bronze"] > b["gold"] + b["silver"] + b["bronze"]
    if a["gold"] != b["gold"]:
        return a["gold"] > b["gold"]
    if a["silver"] != b["silver"]:
        return a["silver"] > b["silver"]
    return a["bronze"] > b["bronze"]


def winning_house(houses):
    best = 0
    for i in range(1, len(houses)):
        if better(houses[i], houses[best]):  # viz: house
            best = i
    return houses[best]["name"]


def main():
    data = sys.stdin.read().split()
    houses = []
    for i in range(int(data[0])):
        name, gold, silver, bronze = data[1 + 4 * i:5 + 4 * i]
        houses.append({"name": name, "gold": int(gold), "silver": int(silver), "bronze": int(bronze)})
    print(winning_house(houses))


main()
