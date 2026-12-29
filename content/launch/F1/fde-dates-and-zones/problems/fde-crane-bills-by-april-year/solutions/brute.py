import json

ENDS = [("Q1", "04-01", "06-30"), ("Q2", "07-01", "09-30"), ("Q3", "10-01", "12-31"), ("Q4", "01-01", "03-31")]


def table(bills):
    out = []
    if not bills:
        return out
    years = [int(b["date"].split("-")[0]) for b in bills]
    for y in range(min(years) - 1, max(years) + 1):
        for name, a, b in ENDS:
            c = str(y + 1 if name == "Q4" else y)
            inside = [x["paise"] for x in bills if c + "-" + a <= x["date"] <= c + "-" + b]
            if inside:
                out.append({"year": str(y) + "-" + str(y + 1)[2:], "quarter": name, "bills": len(inside), "paise": sum(inside)})
    return out


for _ in range(int(input())):
    print(json.dumps(table(json.loads(input())["bills"]), sort_keys=True))
