import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
verbs = ["book_room", "free_rooms", "move_guest", "bill_total", "send_towels", "late_checkout", "list_dirty_rooms", "add_charge"]
names = ["room", "guest", "nights", "floor", "city", "note", "breakfast", "amount", "tags", "urgent", "arrival", "bed"]
lines = ["Book a room for a guest.", "Give the rooms that are free", "on one floor, cheapest first.", "Works only for today.", "Amount is in paise,   not in rupees.", "Zimmer für Gäste.", "Rooms are texts, like 204."]
notes = ["TODO: ask Ravi about the old rooms.", "Uses the table folio_v2.", "Raises KeyError when the hotel is closed."]
values = {"str": ['"twin"', '""', "None", '"all day"'], "int": ["0", "1", "30", "None"], "float": ["0.0", "2.5", "None"], "bool": ["False", "True"], "list": ["None"], "": ["None", "0", '"x"', "False"]}
def argument(x, default):
    a = rng.choice(["str", "int", "float", "bool", "list", ""])
    s = x + (": " + a if a else "")
    return s + ((" = " if a else "=") + rng.choice(values[a]) if default else "")
for _ in range(t):
    chosen = rng.sample(names, rng.randint(0, min(n, len(names))))
    if rng.random() < (0.8 if kind == "server" else 0.2):
        chosen.insert(rng.randint(0, len(chosen)), rng.choice(["_staff", "_hotel"]))
    cut = rng.randint(0, len(chosen))
    parts = [argument(x, i >= cut) for i, x in enumerate(chosen)]
    if parts and rng.random() < (0.7 if kind == "star" else 0.15):
        k = rng.randint(0, len(parts) - 1)
        parts = parts[:k] + ["*"] + [argument(x, rng.random() < 0.5) for x in chosen[k:]]
    code = "def %s(%s):\n" % (rng.choice(verbs), ", ".join(parts))
    p = rng.random()
    if p < 0.85:
        doc = ["    " + x if i else x for i, x in enumerate(rng.sample(lines, rng.randint(1, 3)))]
        if rng.random() < 0.3:
            doc = [""] + ["    " + doc[0]] + doc[1:]
        if rng.random() < 0.6:
            doc += [rng.choice(["", "    "])] + ["    " + x for x in rng.sample(notes, rng.randint(1, 2))]
        code += '    """' + "\n".join(doc) + ('\n    """\n' if len(doc) > 1 else '"""\n')
    code += "    return None\n"
    print(json.dumps(code).replace("  ", " \\u0020"))
