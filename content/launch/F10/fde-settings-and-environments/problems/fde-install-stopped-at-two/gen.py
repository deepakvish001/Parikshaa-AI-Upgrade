import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["lab_host", "lab_port", "db_host", "db_name", "sms_sender", "mail_from", "backup_folder", "printer_name", "scan_folder", "hospital_code", "bed_count", "night_offset", "pharmacy_url", "ward_list", "theatre_code", "blood_bank_host", "xray_host", "bill_prefix", "tax_code", "locale"]
SWITCH = ["sms_on", "mail_on", "backup_on", "xray_on"]
print(t)
for _ in range(t):
    names = rng.sample(NAMES, rng.randint(1, min(n, 20)))
    needed, settings = [], {}
    for x in names:
        e = {"name": x}
        if rng.random() < (0.9 if kind == "switch" else 0.35):
            e["when"] = rng.choice(SWITCH)
        needed.append(e)
        r = rng.random()
        if r < 0.2:
            continue
        if kind == "zero" and r < 0.7:
            settings[x] = rng.choice([0, False])
        elif kind == "blank" and r < 0.7:
            settings[x] = rng.choice(["", " ", "   ", None])
        else:
            settings[x] = rng.choice([0, False, None, "", "  ", True, 5432, "10.7.0.4", " hosur ", "होसुर", "0"])
    for s in SWITCH:
        if rng.random() < 0.8:
            settings[s] = rng.choice([True, True, True, False, None, "no", "true", 1, 0])
    if len(settings) < 25:
        settings["note"] = ""
    print(json.dumps({"needed": needed, "settings": settings}, ensure_ascii=False))
