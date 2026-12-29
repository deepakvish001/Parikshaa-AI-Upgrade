import csv
import io
import json


def read_register(text):
    records, begin = [], 1
    reader = csv.reader(io.StringIO(text, newline=""))
    for cells in reader:
        if cells:
            records.append((begin, cells))
        begin = reader.line_num + 1
    return records, None


for _ in range(int(input())):
    records, open_line = read_register(json.loads(input())["text"])
    print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))
