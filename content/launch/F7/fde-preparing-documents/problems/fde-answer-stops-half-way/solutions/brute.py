import json


def tree(lines):
    root = {"level": 0, "head": None, "own": [], "inside": [], "all": []}
    stack = [root]
    for level, text in lines:
        if level:
            while stack[-1]["level"] >= level:
                stack.pop()
            for box in stack:
                box["all"].append((level, text))
            box = {"level": level, "head": text, "own": [], "inside": [], "all": []}
            stack[-1]["inside"].append(box)
            stack.append(box)
        else:
            stack[-1]["own"].append(text.split())
            for box in stack:
                box["all"].append((0, text))
    return root


def parts_of(box, size):
    total = sum(len(text.split()) for level, text in box["all"] if level == 0)
    if total == 0:
        return []
    if total <= size:
        return [{"head": box["head"], "lines": [text for _, text in box["all"]]}]
    groups = []
    for words in box["own"]:
        if len(words) > size:
            groups += [[words[k:k + size]] for k in range(0, len(words), size)] + [None]
        elif groups and groups[-1] is not None and sum(map(len, groups[-1])) + len(words) <= size:
            groups[-1].append(words)
        else:
            groups.append([words])
    out = [{"head": box["head"], "lines": [" ".join(w) for w in g]} for g in groups if g is not None]
    for smaller in box["inside"]:
        out += parts_of(smaller, size)
    return out


for _ in range(int(input())):
    case = json.loads(input())
    out = []
    for box in tree(case["lines"])["inside"]:
        out += parts_of(box, case["size"])
    print(json.dumps(out, sort_keys=True))
