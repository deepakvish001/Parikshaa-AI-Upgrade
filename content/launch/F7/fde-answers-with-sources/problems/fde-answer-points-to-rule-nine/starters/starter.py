import json
import re

MARK = re.compile(r"( *)\[ *([0-9]+(?: *, *[0-9]+)*) *\]")


def tidy_marks(answer, count):
    # TODO: MARK finds the spaces before a mark (group 1) and its numbers (group 2)
    return {"answer": answer, "sources": [], "unreal": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(tidy_marks(case["answer"], case["count"]), sort_keys=True))


main()
