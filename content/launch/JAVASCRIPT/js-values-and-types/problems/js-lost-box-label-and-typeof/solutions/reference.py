import json
import sys


def main():
    lines = sys.stdin.read().split("\n")
    for text in lines[1 : int(lines[0]) + 1]:
        text = text.strip()
        if text in ("undefined", "function"):
            print(text, text)
            continue
        v = json.loads(text)
        if v is None:
            print("object null")
        elif isinstance(v, bool):
            print("boolean boolean")
        elif isinstance(v, (int, float)):
            print("number number")
        elif isinstance(v, str):
            print("string string")
        elif isinstance(v, list):
            print("object array")
        else:
            print("object object")


main()
