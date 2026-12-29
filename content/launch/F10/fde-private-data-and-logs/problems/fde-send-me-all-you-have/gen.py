import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Ravi Kamble", "Sunita Kamble", "Zoë", "Imran", "श्री नाथ"]
print(t)
for _ in range(t):
    phones = ["555%07d" % rng.randint(0, 9999999) for _ in range(rng.randint(1, max(2, n // 4)))]
    patients = []
    for i in range(rng.randint(1, n)):
        p = {"id": "LP-%d" % (i + 1), "name": rng.choice(NAMES), "phone": rng.choice(phones) if rng.random() < 0.88 else None, "merged_into": None}
        if i and rng.random() < (0.6 if kind == "merged" else 0.3):
            p["merged_into"] = rng.choice(patients[-2:] if kind == "merged" else patients)["id"]
        if rng.random() < 0.3:
            p["desk_note"] = "argues about the price"
        patients.append(p)
    rng.shuffle(patients)
    ids = [p["id"] for p in patients]
    card = rng.choice(ids)
    near = [card] + rng.sample(ids, min(len(ids), 3))
    any_card = lambda: rng.choice(near if rng.random() < 0.6 else ids)
    few = lambda: rng.randint(0 if n < 9 else n // 2, n)
    reports, bills, messages = [], [], []
    for i in range(few()):
        r = {"id": "R%d" % (i + 1), "patient": any_card(), "test": rng.choice(["TSH", "HbA1c", "lipids"]), "value": rng.randint(1, 300)}
        if rng.random() < 0.3:
            r["doctor_note"] = "tell him in person"
        reports.append(r)
    for i in range(few()):
        lines = []
        for _ in range(rng.randint(1, 5 if kind == "bills" else 3)):
            x = {"patient": any_card(), "test": rng.choice(["TSH", "HbA1c", "lipids"]), "paise": rng.choice([0, 35000, 60000, rng.randint(1, 1000000)])}
            if rng.random() < 0.2:
                x["desk_note"] = "staff price"
            lines.append(x)
        b = {"id": "B%d" % (i + 1), "lines": lines, "total": sum(x["paise"] for x in lines), "paid_by": rng.choice(["cash", "UPI"])}
        if rng.random() < 0.2:
            b["desk_note"] = "paid late"
        bills.append(b)
    for i in range(few()):
        about = any_card() if rng.random() < (0.3 if kind == "phones" else 0.55) else None
        messages.append({"id": "M%d" % (i + 1), "phone": rng.choice(phones) if rng.random() < 0.92 else "5559999999", "about": about, "text": rng.choice(["Your report is ready.", "Kal lab band hai.", "Bill due"])})
    staff_only = rng.sample(["desk_note", "doctor_note"], rng.randint(0, 2))
    print(json.dumps({"card": card, "stores": {"patients": patients, "reports": reports, "bills": bills, "messages": messages}, "staff_only": staff_only}, ensure_ascii=False))
