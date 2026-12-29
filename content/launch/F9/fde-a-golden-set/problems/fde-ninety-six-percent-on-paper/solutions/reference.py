import json


def find_leaks(examples, golden, callbacks, limit):
    def first_call(call):
        while call in callbacks:
            call = callbacks[call]
        return call

    def words(text):
        text = text.lower()
        for mark in ".,?!-/":
            text = text.replace(mark, " ")
        return set(text.split())

    seen = [(e["id"], first_call(e["call"]), words(e["text"])) for e in examples]
    leaks, shown, clean = [], [0, 0], [0, 0]
    for g in golden:
        talk, mine = first_call(g["call"]), words(g["text"])
        by = None
        for name, their_talk, theirs in seen:
            same_talk = talk is not None and talk == their_talk
            if same_talk or 100 * len(mine & theirs) >= limit * len(mine | theirs):
                by = name
                break
        shown[0] += g["passed"]
        shown[1] += 1
        if by is None:
            clean[0] += g["passed"]
            clean[1] += 1
        else:
            leaks.append([g["id"], by])
    return {"leaks": leaks, "shown": shown, "clean": clean}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_leaks(case["examples"], case["golden"], case["callbacks"], case["limit"]), sort_keys=True))


main()
