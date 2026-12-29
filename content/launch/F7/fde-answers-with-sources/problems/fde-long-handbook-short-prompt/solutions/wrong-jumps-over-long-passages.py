import json


def share_words(budget, fixed, parts):
    rest = budget - fixed
    if rest < 0:
        return None
    take = {part["name"]: [] for part in parts}

    def fill(part, room):
        """Take the next passages while they fit; return the words spent."""
        mine, spent = take[part["name"]], 0
        for p in part["passages"]:
            cost = p["words"] + 1
            if p["rule"] in mine or spent + cost > room:
                continue
            spent += cost
            mine.append(p["rule"])
        return spent

    pot = rest
    for part in parts:
        pot -= fill(part, rest * part["percent"] // 100)
    for part in parts:
        pot -= fill(part, pot)
    return {"take": take, "free": pot}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(share_words(case["budget"], case["fixed"], case["parts"]), sort_keys=True))


main()
