import json


def compare(truth, old, new):
    before = {line["id"]: line["kind"] for line in reversed(old)}
    after = {line["id"]: line["kind"] for line in reversed(new)}
    out = {"both_right": 0, "both_wrong": 0, "mended": [], "broken": [], "left_out": 0}
    for cid in sorted(truth):
        if cid not in before or cid not in after:
            out["left_out"] += 1
            continue
        was = before[cid] == truth[cid]
        now = after[cid] == truth[cid]
        if was and now:
            out["both_right"] += 1
        elif now:
            out["mended"].append(cid)
        elif was:
            out["broken"].append(cid)
        else:
            out["both_wrong"] += 1
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["truth"], case["old"], case["new"]), sort_keys=True))


main()
