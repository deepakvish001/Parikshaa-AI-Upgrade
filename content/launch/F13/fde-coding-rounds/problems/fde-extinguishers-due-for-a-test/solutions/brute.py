import json

for _ in range(int(input())):
    c = json.loads(input())
    asked, waits, calls = {}, [], 0
    mark, fails, begun, rows, end = "first", 0, 1, [], None
    while end is None:
        answers = c["pages"][mark]
        k = asked.get(mark, 0)
        asked[mark] = k + 1
        calls += 1
        a = answers[k] if k < len(answers) else answers[-1]
        s = a["status"]
        if s == 200:
            rows += a["items"]
            fails = 0
            mark = a["next"]
            if mark is None:
                end = "done"
        elif s == 410 and begun == 1:
            begun, mark, fails, rows = 2, "first", 0, []
        elif s in (429, 500, 502, 503, 504) and fails < 3:
            waits.append(a["retry_after"] if "retry_after" in a else [1, 2, 4][fails])
            fails += 1
        else:
            end = "stopped"
    ids = {r["id"] for r in rows}
    if end == "stopped":
        answer = {"state": end, "status": s, "read": len(ids)}
    else:
        due = {}
        for i in ids:
            top = sorted((r for r in rows if r["id"] == i), key=lambda r: -r["version"])[0]
            late = top["test_by"] is None or top["test_by"] < c["day"]
            if late and top.get("scrapped") is not True:
                due[top["site"]] = due.get(top["site"], 0) + 1
        answer = {"state": end, "due": due}
    print(json.dumps({"answer": answer, "calls": calls, "waits": waits}, sort_keys=True))
