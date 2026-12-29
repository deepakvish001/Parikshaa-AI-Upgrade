import json

for _ in range(int(input())):
    c = json.loads(input())
    pay = [(w, m) for w, m in c["start"].items()]
    for i in sorted({run["batch"] for run in c["runs"]}):
        pay += [(x["worker"], x["minutes"]) for x in c["batches"][i]["lines"]]
    print(json.dumps({w: sum(m for v, m in pay if v == w) for w, _ in pay}, sort_keys=True))
