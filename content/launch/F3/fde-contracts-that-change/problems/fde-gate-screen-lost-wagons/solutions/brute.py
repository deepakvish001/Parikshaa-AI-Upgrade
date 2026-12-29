import json


def look(record):
    told = {k: v for k, v in record.items() if v is not None}
    out = {"wagon": None, "late": None, "loaded": None, "old": []}
    old_name = {"wagon": "wagon", "late": "delay_min", "loaded": "loaded"}
    new_name = {"wagon": "wagon_no", "late": "late_min", "loaded": "is_loaded"}
    for field in ("wagon", "late", "loaded"):
        if new_name[field] in told:
            out[field] = told[new_name[field]]
        elif old_name[field] in told:
            out[field] = told[old_name[field]]
            out["old"].append(old_name[field])
    out["old"].sort()
    return out


for _ in range(int(input())):
    print(json.dumps(look(json.loads(input())), sort_keys=True))
