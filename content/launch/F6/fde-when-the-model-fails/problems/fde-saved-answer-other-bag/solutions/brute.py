import json


def words(q):
    return q.lower().split()


def same(a, b):
    for part in ("lang", "prompt", "model"):
        if a[part] != b[part]:
            return False
    if words(a["question"]) != words(b["question"]):
        return False
    return a["facts"] == b["facts"]


for _ in range(int(input())):
    case = json.loads(input())
    written, replies, calls = [], [], 0
    for m in case["msgs"]:
        last = None
        for old, text in reversed(written):
            if same(old, m):
                last = (m["at"] - old["at"], text)
                break
        if last and last[0] <= case["fresh"]:
            replies.append({"from": "saved", "text": last[1]})
            continue
        calls += 1
        if not m.get("down"):
            written.append((m, "answer %d" % calls))
            replies.append({"from": "model", "text": "answer %d" % calls})
        elif last and last[0] <= case["stale"]:
            replies.append({"from": "old", "text": last[1]})
        else:
            replies.append({"from": "nobody", "text": None})
    print(json.dumps({"calls": calls, "replies": replies}, sort_keys=True))
