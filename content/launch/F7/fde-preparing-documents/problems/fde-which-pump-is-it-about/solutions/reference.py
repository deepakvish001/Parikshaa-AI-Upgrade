import json


def with_path(name, lines):
    out, headings = [], []
    for level, text in lines:
        if level == 0:
            out.append({"path": [name] + [h for _, h in headings], "text": text})
            continue
        while headings and headings[-1][0] >= level:
            headings.pop()
        headings.append((level, text))
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(with_path(case["name"], case["lines"]), sort_keys=True))


main()
