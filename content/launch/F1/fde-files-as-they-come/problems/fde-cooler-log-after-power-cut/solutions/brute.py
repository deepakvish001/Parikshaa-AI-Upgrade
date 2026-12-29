import json


def whole_from(line, a):
    for b in range(a + 1, len(line)):
        if line[b] == "}":
            try:
                return json.loads(line[a:b + 1]), b + 1
            except ValueError:
                pass
    return None, a


def look(text):
    records, damaged = [], []
    for number, line in enumerate(text.split("\n"), 1):
        rest, i = "", 0
        while i < len(line):
            thing, end = whole_from(line, i) if line[i] == "{" else (None, i)
            if thing is not None and "id" in thing:
                records.append(thing)
                i = end
            elif thing is not None:
                rest += line[i:end]
                i = end
            else:
                rest += line[i]
                i += 1
        if rest.strip(" ") != "":
            damaged.append(number)
    return records, damaged


for _ in range(int(input())):
    records, damaged = look(json.loads(input())["text"])
    print(json.dumps({"records": records, "damaged": damaged}, sort_keys=True))
