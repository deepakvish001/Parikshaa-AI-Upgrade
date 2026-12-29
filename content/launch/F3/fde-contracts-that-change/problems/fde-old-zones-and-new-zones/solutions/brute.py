import json


def raise_to_two(r):
    new = {"wagon": {"no": r["wagon"]}, "status": {"A": "ARRIVED", "M": "MOVING", "H": "HELD"}[r["state"]]}
    if r.get("km_left") is not None:
        new["left_m"] = r["km_left"] * 1000
    if r.get("eta") is not None:
        new["eta_min"] = int(r["eta"][:2]) * 60 + int(r["eta"][3:])
    new["seals"] = [] if r.get("seal") is None else [{"intact": r["seal"] == "OK"}]
    return new


def read_two(r):
    metres, broken, seals = r.get("left_m"), 0, r.get("seals") or []
    for s in seals:
        if not s["intact"]:
            broken += 1
    km = None
    if metres is not None:
        km = metres // 1000
        if metres % 1000:
            km += 1
    return {"wagon": r["wagon"]["no"], "status": r["status"], "km_left": km, "eta": r.get("eta_min"), "sealed": None if not seals else broken == 0}


for _ in range(int(input())):
    rec = json.loads(input())
    main_number = int(rec.get("version", "1").partition(".")[0])
    if main_number == 1:
        rec = raise_to_two(rec)
    print(json.dumps(read_two(rec) if main_number in (1, 2) else None, sort_keys=True))
