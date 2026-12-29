import json
import zlib


def bucket(rid):
    return zlib.crc32(rid.encode()) % 100


def replay(case):
    lines, when = case["lines"], {}
    used = [False] * len(lines)
    for i, first in enumerate(lines):
        if used[i]:
            continue
        if first["id"] is None:
            if first["level"] != "debug":
                when[first["n"]] = first["n"]
            continue
        group, over = [], False
        for j in range(i, len(lines)):
            if lines[j]["id"] == first["id"] and not over:
                group.append(lines[j])
                used[j] = True
                over = lines[j]["event"] == "end"
        errors = [x["n"] for x in group if x["level"] == "error"]
        if errors:
            for x in group:
                when[x["n"]] = max(x["n"], errors[0])
        elif not over:
            for x in group:
                when[x["n"]] = None
        else:
            end = group[-1]
            warned = any(x["level"] == "warn" for x in group)
            if end["ms"] >= case["slow_ms"] or warned or bucket(first["id"]) < case["percent"]:
                for x in group:
                    if x["level"] != "debug":
                        when[x["n"]] = end["n"]
    written = []
    for x in lines:
        now = sorted(n for n, w in when.items() if w == x["n"])
        if now:
            written.append([x["n"], now])
    return {"written": written, "close": sorted(n for n, w in when.items() if w is None)}


for _ in range(int(input())):
    print(json.dumps(replay(json.loads(input())), sort_keys=True))
