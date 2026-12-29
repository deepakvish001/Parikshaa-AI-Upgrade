import json


def undo(log, bad):
    rows = {}
    for write in log:
        rows.setdefault((write["meter"], write["day"]), []).append(write)
    out = {"put": [], "remove": [], "leave": []}
    for (meter, day), writes in rows.items():
        good = [w for w in writes if w["batch"] not in bad]
        if len(good) == len(writes):
            continue
        if writes[-1] in good:
            want = writes[-1]["new"]
        else:
            want = writes[-1]["old"]
        if want == writes[-1]["new"]:
            out["leave"].append([meter, day])
        elif want is None:
            out["remove"].append([meter, day])
        else:
            out["put"].append([meter, day, want])
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = undo(case["log"], case["bad"])
        print(json.dumps({name: sorted(rows) for name, rows in out.items()}, sort_keys=True))


main()
