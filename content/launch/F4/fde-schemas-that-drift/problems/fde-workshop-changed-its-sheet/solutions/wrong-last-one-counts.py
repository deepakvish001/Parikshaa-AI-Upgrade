import json


def compare_columns(before, now):
    def tidy(name):
        return " ".join(name.split()).lower()

    old = {tidy(c["name"]): c["type"] for c in before}
    today, twice = {}, []
    for c in now:
        name = tidy(c["name"])
        if name not in today:
            today[name] = c["type"]
        else:
            today[name] = c["type"]
            if name not in twice:
                twice.append(name)
    order = {name: i for i, name in enumerate(today)}
    twice.sort(key=lambda name: order[name])
    changed = []
    for name, kind in old.items():
        if name in today and today[name] != kind and "empty" not in (kind, today[name]):
            changed.append([name, kind, today[name]])
    return {
        "new": [name for name in today if name not in old],
        "lost": [name for name in old if name not in today],
        "changed": changed,
        "twice": twice,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_columns(case["before"], case["now"]), sort_keys=True))


main()
