import csv
import json


def read_register(text):
    records = []
    for number, line in enumerate(text.split("\n"), 1):
        for cells in csv.reader([line.rstrip("\r")]):
            if cells:
                records.append((number, cells))
    return records, None


for _ in range(int(input())):
    records, open_line = read_register(json.loads(input())["text"])
    print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))
