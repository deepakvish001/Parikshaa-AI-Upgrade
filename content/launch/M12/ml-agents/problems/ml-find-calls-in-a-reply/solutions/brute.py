import sys
import json
import re


def closes(piece):
    bare = re.sub(r'"(?:[^"\\]|\\.)*"', "", piece, flags=re.S)
    return '"' not in bare and bare.count("{") == bare.count("}")


def find_calls(text):
    found = []
    i = 0
    while i < len(text):
        j = i + 1
        while j < len(text) and text[j] in "abcdefghijklmnopqrstuvwxyz_":
            j += 1
        if text[i] != "@" or j == i + 1 or j == len(text) or text[j] != "{":
            i += 1
            continue
        name = text[i + 1:j]
        ends = [e for e in range(j, len(text)) if text[e] == "}"]
        end = next((e for e in ends if closes(text[j:e + 1])), None)
        if end is None:
            found.append((name, None))
            i = j + 1
            continue
        try:
            found.append((name, json.loads(text[j:end + 1])))
        except ValueError:
            found.append((name, None))
        i = end + 1
    return found


def main():
    rows = sys.stdin.read().split("\n")
    for r in range(int(rows[0])):
        calls = find_calls(json.loads(rows[1 + r]))
        print(len(calls))
        for name, args in calls:
            print(name, "broken" if args is None else json.dumps(args, sort_keys=True))


main()
