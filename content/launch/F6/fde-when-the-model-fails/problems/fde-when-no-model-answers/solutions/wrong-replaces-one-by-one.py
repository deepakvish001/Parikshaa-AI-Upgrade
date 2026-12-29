import json
import re


def rule_answer(rules, bag):
    for rule in rules:
        fits = True
        for field, want in rule["when"].items():
            has = bag.get(field)
            if isinstance(want, list):
                fits = fits and has in want
            else:
                fits = fits and has == want
        places = re.findall(r"\{([a-z_]+)\}", rule["say"])
        if fits and all(bag.get(p) is not None for p in places):
            text = rule["say"]
            for p in places:
                text = text.replace("{" + p + "}", str(bag[p]))
            return {"rule": rule["name"], "text": text}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([rule_answer(case["rules"], bag) for bag in case["bags"]], sort_keys=True))


main()
