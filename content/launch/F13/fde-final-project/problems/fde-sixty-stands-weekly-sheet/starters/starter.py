import csv
import io
import json
import re
from datetime import date


def read_export(text):
    # TODO: read the sheet row by row
    return {"stands": {}, "bad": []}


def main():
    for _ in range(int(input())):
        result = read_export(json.loads(input())["export"])
        bad = [{"row": b["row"], "stand": b["stand"], "why": sorted(b["why"])} for b in result["bad"]]
        print(json.dumps({"stands": result["stands"], "bad": sorted(bad, key=lambda b: b["row"])}, sort_keys=True))


main()
