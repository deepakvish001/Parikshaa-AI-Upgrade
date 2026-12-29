import json


def follow_order(lines, ref):
    rows = []
    for text in lines:
        head, msg = text.split(" msg=", 1)
        parts = head.split(" ")
        fields = dict(p.split("=", 1) for p in parts[2:])
        rows.append((parts[1], fields, msg))

    orders = {f["order"] for _, f, _ in rows if f.get("ref") == ref and "order" in f}
    exchs = {f["exch"] for _, f, _ in rows if f.get("order") in orders and "exch" in f}

    found = {"lines": [], "system": None, "last": None}
    for number, (system, f, msg) in enumerate(rows, 1):
        text = lines[number - 1]
        if any("=" + v in text for v in {ref} | orders | exchs):
            found["lines"].append(number)
            found["system"], found["last"] = system, msg
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(follow_order(case["lines"], case["ref"]), sort_keys=True))


main()
