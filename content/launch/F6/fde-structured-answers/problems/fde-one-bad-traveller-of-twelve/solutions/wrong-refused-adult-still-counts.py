import json


def tidy(name):
    return " ".join(name.split()) if isinstance(name, str) else ""


def first_fault(item):
    if not isinstance(item, dict):
        return "not a traveller"
    if not tidy(item.get("name")):
        return "name"
    if type(item.get("age")) is not int or not 0 <= item["age"] <= 120:
        return "age"
    return None


def sort_travellers(items):
    whys, seen, adults = [], set(), set()
    for item in items:
        why = first_fault(item)
        if why is None:
            key = (tidy(item["name"]).lower(), item["age"])
            if key in seen:
                why = "repeat"
            seen.add(key)
            if item["age"] >= 18:
                adults.add(key[0])
        if isinstance(item, dict) and tidy(item.get("name")):
            age = item.get("age")
            if not isinstance(age, (int, float)) or age >= 18:
                adults.add(tidy(item["name"]).lower())
        whys.append(why)
    good, bad = [], []
    for place, (item, why) in enumerate(zip(items, whys), 1):
        if why is None and item["age"] < 2 and tidy(item.get("with")).lower() not in adults:
            why = "no adult"
        if why is None:
            good.append({"name": tidy(item["name"]), "age": item["age"]})
        else:
            bad.append({"place": place, "why": why})
    return {"good": good, "bad": bad}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(sort_travellers(case["items"]), sort_keys=True))


main()
