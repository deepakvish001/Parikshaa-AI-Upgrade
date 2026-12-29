import json
import re

MARK = re.compile(r"( *)\[ *([0-9]+(?: *, *[0-9]+)*) *\]")


def tidy_marks(answer, count):
    new, unreal = {}, set()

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

    MARK.sub(rewrite, answer)
    text = MARK.sub(lambda m: m.group(0) if any(1 <= int(x) <= count for x in m.group(2).split(",")) else "", answer)
    text = MARK.sub(lambda m: m.group(1) + "[" + ", ".join(dict.fromkeys(x.strip() for x in m.group(2).split(",") if 1 <= int(x) <= count)) + "]", text)
    for old, fresh in new.items():
        text = MARK.sub(lambda m: re.sub(r"\b%d\b" % old, str(fresh), m.group(0)), text)
    return {"answer": text, "sources": list(new), "unreal": sorted(unreal)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(tidy_marks(case["answer"], case["count"]), sort_keys=True))


main()
