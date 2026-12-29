import json
import re

MARK = re.compile(r"( *)\[ *([0-9]+(?: *, *[0-9]+)*) *\]")


def tidy_marks(answer, count):
    new, unreal = {}, set()
    for m in MARK.finditer(answer):
        for x in map(int, m.group(2).split(",")):
            if 1 <= x <= count:
                new[x] = 0
    new = {x: i for i, x in enumerate(sorted(new), 1)}

    def rewrite(m):
        numbers = []
        for x in map(int, m.group(2).split(",")):
            if not 1 <= x <= count:
                unreal.add(x)
                continue
            new.setdefault(x, len(new) + 1)
            if new[x] not in numbers:
                numbers.append(new[x])
        if not numbers:
            return ""
        return m.group(1) + "[" + ", ".join(map(str, numbers)) + "]"

    text = MARK.sub(rewrite, answer)
    return {"answer": text, "sources": list(new), "unreal": sorted(unreal)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(tidy_marks(case["answer"], case["count"]), sort_keys=True))


main()
