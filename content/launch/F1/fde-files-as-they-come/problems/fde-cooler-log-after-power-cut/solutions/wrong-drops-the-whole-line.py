import json


def read_log(text):
    records, damaged = [], []
    for number, line in enumerate(text.split("\n"), 1):
        if line.strip() == "":
            continue
        try:
            thing = json.loads(line)
        except ValueError:
            thing = None
        if isinstance(thing, dict) and "id" in thing:
            records.append(thing)
        else:
            damaged.append(number)
    return records, damaged


for _ in range(int(input())):
    records, damaged = read_log(json.loads(input())["text"])
    print(json.dumps({"records": records, "damaged": damaged}, sort_keys=True))
