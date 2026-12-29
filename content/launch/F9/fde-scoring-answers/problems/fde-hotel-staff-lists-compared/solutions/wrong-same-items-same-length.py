import json


def wrong_lists(kinds, resumes):
    def shape(kind, items):
        items = [json.dumps(x, sort_keys=True) for x in items or []]
        if kind == "set":
            return set(items)
        if kind == "bag":
            return set(items), len(items)
        return items

    wrong = {field: [] for field in kinds}
    for r in resumes:
        for field, kind in kinds.items():
            if shape(kind, r["key"].get(field)) != shape(kind, r["read"].get(field)):
                wrong[field].append(r["id"])
    return wrong


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(wrong_lists(case["kinds"], case["resumes"]), sort_keys=True))


main()
