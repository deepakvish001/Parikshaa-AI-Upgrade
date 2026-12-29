import json


def pack(questions, files, limit):
    words = {(f["client"], f["name"]): f["words"] for f in files}
    packs, refused, newest = [], [], {}
    for q in questions:
        client, need, why = q["client"], {}, None
        for name in q["files"]:
            found = words.get((client, name), words.get((None, name)))
            if found is None:
                why = "not allowed" if any(n == name for _, n in words) else "not found"
                break
            need[name] = found
        if why is None and sum(need.values()) > limit:
            why = "too long"
        if why:
            refused.append({"client": client, "id": q["id"], "why": why})
            continue
        now = newest.get(client)
        if now is None or sum((now["files"] | need).values()) > limit:
            now = newest[client] = {"client": client, "questions": [], "files": {}}
            packs.append(now)
        now["questions"].append(q["id"])
        now["files"].update(need)
    for p in packs:
        p["words"] = sum(p["files"].values())
        p["files"] = sorted(p["files"])
    return {"packs": packs, "refused": refused}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(pack(c["questions"], c["files"], c["limit"]), sort_keys=True))


main()
