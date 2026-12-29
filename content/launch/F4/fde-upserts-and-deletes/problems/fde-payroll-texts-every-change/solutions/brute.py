import json


def lines(code, record):
    out = []
    for field, value in record.items():
        if field != "code":
            plain = json.dumps(sorted(value) if isinstance(value, list) else value)
            out.append((code, field, plain))
    return out


for _ in range(int(input())):
    c = json.loads(input())
    theirs = [x for code, record in c["saved"].items() for x in lines(code, record)]
    answer = []
    for record in c["tonight"]:
        code = record["code"]
        send = {}
        for x in lines(code, record):
            filled = any(y[:2] == x[:2] for y in theirs)
            if x not in theirs and (filled or x[2] != "null"):
                send[x[1]] = record[x[1]]
        if len(send) > 0:
            answer.append({"code": code, "set": send})
    print(json.dumps(answer, sort_keys=True))
