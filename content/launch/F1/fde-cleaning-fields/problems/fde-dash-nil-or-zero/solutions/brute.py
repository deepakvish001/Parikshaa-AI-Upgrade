import json

ALWAYS = ["", "-", "--", "na", "n/a", "null"]
TABLE = {}
for kind in ("text", "count", "amount", "answer"):
    for mark in ALWAYS:
        TABLE[kind, mark] = ("gives", None)
for mark in ("nil", "none"):
    TABLE["answer", mark] = ("gives", "none")
    TABLE["count", mark] = ("gives", 0)
    TABLE["text", mark] = ("gives", None)
    TABLE["amount", mark] = ("gives", None)
for mark in ("0", "0.0", "0.00"):
    TABLE["amount", mark] = ("gives", None)

for _ in range(int(input())):
    case = json.loads(input())
    out = {}
    for column in case["kinds"]:
        out[column] = None
    for column, value in case["row"].items():
        if column not in out or value is None:
            continue
        shown = value.strip(" ") if isinstance(value, str) else value
        found = TABLE.get((case["kinds"][column], str(shown).lower()))
        out[column] = shown if found is None else found[1]
    print(json.dumps(out, sort_keys=True, ensure_ascii=False))
