import json


def find(case):
    words, now = [], ""
    for c in case["message"].lower() + " ":
        if c.isalnum():
            now += c
        elif now:
            words.append(now)
            now = ""
    padded = " ".join(words)
    if not any(p in padded for p in case["allowed"]):
        return sorted(name for name, ps in case["blocked"].items() if any(p in padded for p in ps))
    places = []
    listed = [(p, name) for name, ps in case["blocked"].items() for p in ps] + [(p, None) for p in case["allowed"]]
    for phrase, name in listed:
        parts = phrase.split(" ")
        for i in range(len(words) - len(parts) + 1):
            if all(words[i + k] == parts[k] for k in range(len(parts))):
                places.append((i, -len(parts), name))
    places.sort(key=lambda x: x[:2])
    free, seen = 0, set()
    for i, minus, name in places:
        if i >= free:
            free = i - minus
            seen.add(name)
    return sorted(seen - {None})


for _ in range(int(input())):
    print(json.dumps(find(json.loads(input()))))
