import json


def join_pages(pages):
    rows, doubt, so_far = [], [], 0
    for number, page in enumerate(pages, 1):
        before = len(rows)
        for carton, goods, pieces in page:
            if not (carton or goods or pieces) or carton.lower() == "carton":
                continue
            if goods.lower() in ("carried forward", "brought forward", "total"):
                if (pieces == "" or int(pieces) != so_far) and number not in doubt:
                    doubt.append(number)
            elif pieces == "":
                if len(rows) > before:
                    rows[-1]["goods"] += " " + goods
            else:
                if carton.lower() in ("", '"', "do"):
                    carton = rows[-1]["carton"]
                rows.append({"carton": carton, "goods": goods, "pieces": int(pieces)})
                so_far += int(pieces)
    return {"rows": rows, "doubt": doubt}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(join_pages(case["pages"]), sort_keys=True))


main()
