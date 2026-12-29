import json


def stands(quote, page):
    q, p = quote.lower().split(), page.lower().split()
    for i in range(len(p) - len(q) + 1):
        if p[i:i + len(q)] == q:
            return True
    return False


def verdict(pages, key, reply):
    if key["answer"].lower().split() != reply["answer"].lower().split():
        return "wrong answer"
    if reply["quote"] is None or len(reply["quote"].split()) < 3:
        return "no quote"
    somewhere = right_place = right_number = False
    for number, page in enumerate(pages, 1):
        if stands(reply["quote"], page):
            somewhere = True
            if number in key["pages"]:
                right_place = True
                if number == reply["page"]:
                    right_number = True
    if not somewhere:
        return "made up"
    if not right_place:
        return "wrong place"
    return "good" if right_number else "wrong page number"


for _ in range(int(input())):
    case = json.loads(input())
    out = {str(q["id"]): verdict(case["pages"], q["key"], q["reply"]) for q in case["questions"]}
    said = list(out.values())
    print(json.dumps({"verdicts": out, "answers_right": len(said) - said.count("wrong answer"), "can_be_shown": said.count("good")}, sort_keys=True))
