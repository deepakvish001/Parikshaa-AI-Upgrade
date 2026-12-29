import json


def compare_sheets(first, second):
    def final(sheet):
        labels = {}
        for row in sheet:
            label = (row["label"] or "").strip().lower()
            if label:
                labels[row["q"]] = label
        return labels

    a, b = final(first), final(second)
    both = same = 0
    pairs = {}
    for q in a:
        if q not in b:
            continue
        both += 1
        if a[q] == b[q]:
            same += 1
        else:
            pair = tuple(sorted((a[q], b[q])))
            pairs[pair] = pairs.get(pair, 0) + 1
    both = len(set(a) | set(b))
    percent = (200 * same + both) // (2 * both) if both else None
    mixed = sorted(([x, y, times] for (x, y), times in pairs.items()), key=lambda m: (-m[2], m[0], m[1]))
    return {"both": both, "same": same, "percent": percent, "mixed": mixed}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_sheets(case["first"], case["second"]), sort_keys=True))


main()
