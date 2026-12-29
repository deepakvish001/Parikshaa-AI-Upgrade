import json


def object_from(text, i):
    for j in range(i + 1, len(text)):
        if text[j] == "}":
            try:
                return json.loads(text[i:j + 1]), j + 1
            except ValueError:
                pass
    return None, i + 1


for _ in range(int(input())):
    text = json.loads(input())["reply"]
    found, i = [], 0
    while i < len(text):
        if text[i] == "{":
            thing, i = object_from(text, i)
            if thing is not None and "kind" in thing:
                found.append(thing)
        else:
            i += 1
    print(json.dumps(found[-1] if found else None, sort_keys=True))
