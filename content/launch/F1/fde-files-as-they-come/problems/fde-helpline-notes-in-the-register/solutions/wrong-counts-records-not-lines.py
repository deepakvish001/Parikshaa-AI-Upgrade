import csv
import io
import json


def read_register(text):
    records = []
    for number, cells in enumerate(csv.reader(io.StringIO(text, newline="")), 1):
        if cells:
            records.append((number, cells))
    return records, None


for _ in range(int(input())):
    records, open_line = read_register(json.loads(input())["text"])
    print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))
