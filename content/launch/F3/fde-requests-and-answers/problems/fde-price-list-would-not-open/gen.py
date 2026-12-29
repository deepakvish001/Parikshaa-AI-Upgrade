import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Green Court", "पुणे Heights", "Zoë Villa", "Sky Line", "😀 Towers"]


def data():
    rows = [{"unit": "A-%d" % rng.randint(101, 999), "price": rng.randint(1, 10 ** 9), "project": rng.choice(NAMES)} for _ in range(rng.randint(0, n))]
    return rng.choice([rows, {"flats": rows}, {"flats": rows, "next": None}])


print(t)
for _ in range(t):
    text = json.dumps(data(), ensure_ascii=rng.random() < 0.3)
    what = rng.choice({"mix": ["data", "packed", "page", "empty", "bare", "half", "three", "words"], "packed": ["packed", "packed", "three", "bare", "data"], "bytes": ["data", "data", "page", "packed"]}[kind])
    if what in ("packed", "three"):
        for _ in range(1 if what == "packed" else 2):
            text = json.dumps(text, ensure_ascii=False)
    elif what == "page":
        title = rng.choice(["Login", "  Sorry,\n we are  closed ", "", "रख-रखाव", "A < B"])
        a, b = rng.choice([("<title>", "</title>"), ("<TITLE>", "</TITLE>"), ("<Title>", "</title>"), ("<h1>", "</h1>"), ("<title>", "")])
        text = rng.choice(["<!DOCTYPE html>\n<html>", "<html>", "<HTML><HEAD>"]) + a + title + b + "<p>Please sign in</p></html>"
    elif what == "empty":
        text = ""
    elif what == "bare":
        text = rng.choice(["0", "42", "true", "null", '"ok"', '""', '"42"', '"  "'])
    elif what == "half":
        text = text[:rng.randint(1, max(1, len(text) - 1))]
    elif what == "words":
        text = rng.choice(["Service is under repair, please come back at 7", "price;unit\n12;A-1", "{'unit': 'A-1'}", '{"unit": "A-1",}', "दाम की सूची कल सुबह मिलेगी, तब तक रुकिए"])
    if rng.random() < 0.35:
        text = rng.choice(["\ufeff", "\ufeff\n", " ", "\r\n", "\t "]) + text + rng.choice(["", "\n", "  "])
    size = len(text.encode("utf-8"))
    length = rng.choice([None, size, size, size, size + rng.randint(1, 40), max(0, size - 1)] if kind != "bytes" else [size, size, size, size + 1])
    print(json.dumps({"body": text, "length": length}).replace("  ", " \\u0020"))
