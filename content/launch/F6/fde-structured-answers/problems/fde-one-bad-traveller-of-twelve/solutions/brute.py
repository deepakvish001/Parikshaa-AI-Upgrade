import json


def early(items, i):
    x = items[i]
    if type(x) is not dict:
        return "not a traveller"
    if type(x.get("name")) is not str or x["name"].split() == []:
        return "name"
    if type(x.get("age")) is not int or x["age"] < 0 or x["age"] > 120:
        return "age"
    for j in range(i):
        if early_basic(items[j]) and same(items[j]["name"], x["name"]) and items[j]["age"] == x["age"]:
            return "repeat"
    return ""


def early_basic(x):
    return type(x) is dict and type(x.get("name")) is str and len(x["name"].split()) > 0 and type(x.get("age")) is int and x["age"] in range(121)


def same(a, b):
    return [w.lower() for w in a.split()] == [w.lower() for w in b.split()]


for _ in range(int(input())):
    items = json.loads(input())["items"]
    good, bad = [], []
    for i, x in enumerate(items):
        why = early(items, i)
        if why == "" and x["age"] in (0, 1):
            holder = x.get("with")
            if type(holder) is not str or not any(early(items, j) == "" and y["age"] >= 18 and same(y["name"], holder) for j, y in enumerate(items)):
                why = "no adult"
        if why:
            bad.append({"place": i + 1, "why": why})
        else:
            good.append({"name": " ".join(x["name"].split()), "age": x["age"]})
    print(json.dumps({"good": good, "bad": bad}, sort_keys=True))
