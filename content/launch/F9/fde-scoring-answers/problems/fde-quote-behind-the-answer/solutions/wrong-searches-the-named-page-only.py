import json


def check_quotes(pages, questions):
    def tidy(text):
        return " ".join((text or "").lower().split())

    clean = [" " + tidy(p) + " " for p in pages]

    def verdict(key, reply):
        if tidy(key["answer"]) != tidy(reply["answer"]):
            return "wrong answer"
        quote = tidy(reply["quote"])
        if len(quote.split()) < 3:
            return "no quote"
        where = {n for n, text in enumerate(clean, 1) if n == reply["page"] and " " + quote + " " in text}
        if not where:
            return "made up"
        where &= set(key["pages"])
        if not where:
            return "wrong place"
        return "good" if reply["page"] in where else "wrong page number"

    verdicts = {str(q["id"]): verdict(q["key"], q["reply"]) for q in questions}
    said = list(verdicts.values())
    return {
        "verdicts": verdicts,
        "answers_right": len(said) - said.count("wrong answer"),
        "can_be_shown": said.count("good"),
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_quotes(case["pages"], case["questions"]), sort_keys=True))


main()
