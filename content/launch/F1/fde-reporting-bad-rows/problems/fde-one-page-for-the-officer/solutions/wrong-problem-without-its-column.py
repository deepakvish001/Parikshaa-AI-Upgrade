import json


def one_page(findings, top):
    children, causes, first = {}, {}, {}
    for f in findings:
        child, cause = (f["school"], f["row"]), (min(g["column"] for g in findings if g["problem"] == f["problem"]), f["problem"])
        children.setdefault(cause, set()).add(child)
        causes.setdefault(child, set()).add(cause)
        first.setdefault(cause, child)
    page = []
    for cause, held in children.items():
        only = sum(1 for child in held if len(causes[child]) == 1)
        page.append({"column": cause[0], "problem": cause[1], "children": len(held), "only": only, "first": list(first[cause])})
    page.sort(key=lambda c: (-c["children"], -c["only"], c["column"], c["problem"]))
    tail = set()
    for c in page[top:]:
        tail |= children[c["column"], c["problem"]]
    return {"children": len(causes), "causes": page[:top], "others": {"causes": len(page[top:]), "children": len(tail)}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(one_page(case["findings"], case["top"]), sort_keys=True))


main()
