import json


def cells(line):
    n = len(line)
    ink = [line[i] != " " or (0 < i < n - 1 and line[i - 1] != " " and line[i + 1] != " ") for i in range(n)]
    out, i = [], 0
    while i < n:
        if ink[i]:
            j = i
            while j < n and ink[j]:
                j += 1
            out.append((i, j))
            i = j
        else:
            i += 1
    return out


def is_label(text, names):
    for name in names:
        if text.lower() == name.lower():
            return "alone"
        for sep in (":", " :"):
            if text.lower().startswith(name.lower() + sep):
                return len(name) + len(sep)
    return None


def look(lines, names, every):
    for no, line in enumerate(lines):
        row = cells(line)
        for k, (s, e) in enumerate(row):
            hit = is_label(line[s:e], names)
            if hit is None:
                continue
            if hit == "alone":
                if no + 1 == len(lines):
                    continue
                below = [c for c in cells(lines[no + 1]) if set(range(*c)) & set(range(s, e))]
                if below and is_label(lines[no + 1][slice(*below[0])], every) is None:
                    return no + 1, below[0][0], below[0][1]
                continue
            s += hit
            while s < e and line[s] == " ":
                s += 1
            if s < e:
                return no, s, e
            if k + 1 < len(row) and is_label(line[slice(*row[k + 1])], every) is None:
                return no, row[k + 1][0], row[k + 1][1]
    return None


for _ in range(int(input())):
    case = json.loads(input())
    every = [x for names in case["labels"].values() for x in names]
    out = {}
    for field, names in case["labels"].items():
        at = look(case["lines"], names, every)
        out[field] = at and {"value": case["lines"][at[0]][at[1]:at[2]], "line": at[0], "start": at[1], "end": at[2]}
    print(json.dumps(out, sort_keys=True))
