import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
notes = ["ice late, milk warm", "called twice", "said \"sour\"", "", "Jos\u00e9 will call", " two\nlines", "a\n\nb", "one\r\ntwo", "\"", "no, no,\nno", "6\" pipe broken", "can 7", "\n", ",", " "]


def cell(word):
    must = word[:1] == '"' or any(ch in word for ch in ",\r\n")
    if must or rng.random() < 0.2:
        return '"' + word.replace('"', '""') + '"'
    return word


print(t)
for _ in range(t):
    width = rng.randint(2, 4)
    end = rng.choice(["\n", "\n", "\r\n"])
    text = ""
    if rng.random() < 0.6:
        text = ",".join(["no", "note", "state", "by"][:width]) + end
    for i in range(rng.randint(0, n)):
        row = [str(41 + i)] + [rng.choice(notes if kind != "plain" else notes[:3] + ["6\" pipe broken"]) for _ in range(width - 1)]
        if rng.random() < 0.2:
            rng.shuffle(row)
        text += ",".join(cell(w) for w in row) + end
        if rng.random() < 0.12:
            text += end
    if rng.random() < (0.85 if kind == "open" else 0.15):
        before = [cell(rng.choice(notes)) for _ in range(rng.randint(0, width - 1))]
        rest = rng.choice(["", "no one came", "late, again\n57,x,open\n", "he said \"\"no\"\"", "a\r\nb,c", "\"\"", "x\n\n\n"])
        text += ",".join(before + ['"' + rest])
    elif rng.random() < 0.4:
        text = text.rstrip("\r\n") if text.count('"') == 0 else text
    print(json.dumps({"text": text}))
