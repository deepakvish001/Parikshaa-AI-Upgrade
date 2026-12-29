import json


def plain(text):
    return "".join(ch for ch in text.lower().replace("&", "and") if ch.isalnum())


def find_place(city, state, book):
    known = None
    for name, others in book["states"].items():
        if plain(state) in [plain(s) for s in [name, *others]]:
            known = name
    fits = []
    for c in book["cities"]:
        if plain(city) in [plain(s) for s in [c["name"], *c["also"]]] and known in (None, c["state"]):
            fits.append(c)
    if not fits:
        fits = [c for c in book["cities"] if plain(city) in [plain(s) for s in [c["name"], *c["also"]]]]
    if len(fits) == 1:
        return {"city": fits[0]["name"], "state": fits[0]["state"]}
    return {"city": None, "state": known}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        places = [find_place(row["city"], row["state"], case["book"]) for row in case["rows"]]
        print(json.dumps({"places": places}, sort_keys=True))


main()
