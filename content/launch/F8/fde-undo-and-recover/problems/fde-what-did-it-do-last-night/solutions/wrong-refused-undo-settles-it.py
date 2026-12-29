import json


def morning_report(log):
    state, words = {}, {}
    for e in log:
        if e["kind"] == "do":
            no = e["no"]
            words[no] = e["say"]
            state[no] = {"ok": "done", "no answer": "check", "refused": "refused"}[e["result"]]
            if e["result"] == "refused":
                words[no] += f" ({e['why']})"
        elif e["kind"] == "undo":
            if e["result"] == "ok":
                state[e["of"]] = "put_back"
            else:
                state[e["of"]] = "check" if e["result"] == "no answer" else "done"
    out = {"done": [], "put_back": [], "refused": [], "check": []}
    for no, where in state.items():
        out[where].append(words[no])
    return out


def main():
    for _ in range(int(input())):
        print(json.dumps(morning_report(json.loads(input())), sort_keys=True))


main()
