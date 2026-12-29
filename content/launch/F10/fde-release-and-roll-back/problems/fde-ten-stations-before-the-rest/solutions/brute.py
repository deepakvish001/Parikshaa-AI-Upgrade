import hashlib
import json


def pad(version):
    return "".join("%02d" % int(p) for p in version.split("."))


for _ in range(int(input())):
    c = json.loads(input())
    board = sorted(c["releases"], key=lambda r: pad(r["version"]), reverse=True)
    out = []
    for s in c["stations"]:
        answer = None
        for r in board:
            if r["state"] == "withdrawn" or s["model"] < r["needs_model"]:
                continue
            if r["version"] != s["runs"]:
                if r["state"] == "paused":
                    continue
                reach = r["percent"]
                if 0 < reach < 100:
                    if s["lane"] == "early":
                        reach = 100
                    elif s["lane"] == "careful":
                        reach = 0
                digest = hashlib.sha256((r["version"] + "/" + s["name"]).encode("utf-8")).hexdigest()
                if int(digest, 16) % 100 >= reach:
                    continue
            answer = r["version"]
            break
        out.append(answer)
    print(json.dumps(out))
