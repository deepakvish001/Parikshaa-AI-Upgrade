import json


WORDS = {"A": "ARRIVED", "M": "MOVING", "H": "HELD"}


def from_v1(r):
    eta, seal = r.get("eta"), r.get("seal")
    if eta is not None:
        hours, minutes = eta.split(":")
        eta = int(hours) * 60 + int(minutes)
    return {
        "wagon": r["wagon"],
        "status": WORDS[r["state"]],
        "km_left": r.get("km_left"),
        "eta": eta,
        "sealed": None if seal is None else seal == "OK",
    }


def from_v2(r):
    metres, seals = r.get("left_m"), r.get("seals")
    return {
        "wagon": r["wagon"]["no"],
        "status": r["status"],
        "km_left": None if metres is None else (metres + 999) // 1000,
        "eta": r.get("eta_min"),
        "sealed": all(s["intact"] for s in seals) if seals else None,
    }


def to_ours(record):
    main_version = record.get("version", "1")[0]
    if main_version == "1" and "state" not in record or main_version == "2" and "status" not in record:
        return {"wagon": None, "status": None, "km_left": None, "eta": None, "sealed": None}
    if main_version == "1":
        return from_v1(record)
    if main_version == "2":
        return from_v2(record)
    return None


def main():
    for _ in range(int(input())):
        print(json.dumps(to_ours(json.loads(input())), sort_keys=True))


main()
