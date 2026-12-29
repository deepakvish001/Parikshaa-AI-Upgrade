import json


def pad(version):
    return "".join(p.rjust(3, "0") for p in version.split("."))


for _ in range(int(input())):
    c = json.loads(input())
    page = []
    order = sorted(c["changes"], key=lambda x: pad(x["in"]) + str(x["id"]).rjust(9, "0"))
    late = [x for x in order if pad(c["runs"]) < pad(x["in"]) <= pad(c["goes_to"])]
    for x in late:
        page.append(x)
    for x in late:
        for y in late:
            if x.get("undoes") == y["id"]:
                page = [z for z in page if z["id"] != x["id"] and z["id"] != y["id"]]
    out = {}
    for kind in ("act", "new", "fixed"):
        out[kind] = []
        for x in page:
            if x["kind"] == kind and not x.get("inside") and (x["part"] == "all" or x["part"] in c["parts"]):
                out[kind].append(x["text"])
    print(json.dumps(out, sort_keys=True))
