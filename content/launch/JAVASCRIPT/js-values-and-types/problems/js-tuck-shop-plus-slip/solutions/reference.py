import json
import sys


def main():
    lines = sys.stdin.read().split("\n")
    for text in lines[1 : int(lines[0]) + 1]:
        parts = json.loads(text)
        total = sum(int(p) for p in parts)
        first = 0
        for i, p in enumerate(parts):
            if isinstance(p, str):
                first = i + 1
                break
        if first == 0:
            shown = str(total)
        else:
            head = parts[: first - 1]
            shown = (str(sum(head)) if head else "") + "".join(str(p) for p in parts[first - 1 :])
        print(shown, total, first)


main()
