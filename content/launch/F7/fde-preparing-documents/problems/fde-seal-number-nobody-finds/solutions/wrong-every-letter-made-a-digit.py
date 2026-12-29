def read_codes(text, codes):
    for letter, digit in ("O0", "Q0", "I1", "l1", "S5", "B8", "Z2"):
        text = text.replace(letter, digit)
    return {"text": text, "ask": []}


import json
for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(read_codes(case["text"], case["codes"]), sort_keys=True))
