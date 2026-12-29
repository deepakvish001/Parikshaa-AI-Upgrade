import hashlib
import json
from collections import Counter


def part_ids(parts):
    ids, met = [], Counter()
    for part in parts:
        content = " ".join(" ".join([part["model"]] + part["path"] + [part["text"]]).split())
        met[content] += 1
        ids.append(hashlib.sha256((content + str(met[content])).encode()).hexdigest()[:30])
    return ids


def look(ids, parts):
    """What is wrong with the IDs of one edition, or "ok"."""
    if len(ids) != len(parts):
        return "%d IDs for %d parts" % (len(ids), len(parts))
    if not all(isinstance(x, str) and 1 <= len(x) <= 40 for x in ids):
        return "an ID is not a text of 1 to 40 characters"
    return "ok" if len(set(ids)) == len(ids) else "two parts have the same ID"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        old, new = part_ids(case["old"]), part_ids(case["new"])
        said = [s for s in (look(old, case["old"]), look(new, case["new"])) if s != "ok"]
        place = {} if said else {x: k + 1 for k, x in enumerate(old)}
        print(json.dumps({"ids": said[0] if said else "ok", "notes": [place.get(x) for x in new]}, sort_keys=True))


main()
