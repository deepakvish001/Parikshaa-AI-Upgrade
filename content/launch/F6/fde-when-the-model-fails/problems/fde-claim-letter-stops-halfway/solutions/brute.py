import json


def new_part(letter, piece):
    for start in range(len(letter)):
        tail = letter[start:]
        if len(tail) < 8:
            break
        if piece[:len(tail)] == tail:
            return piece[len(tail):]
    return piece


def cut(letter):
    keep = ""
    sentence = ""
    for c in letter:
        sentence += c
        if c in ".!?":
            keep += sentence
            sentence = ""
    return keep


for _ in range(int(input())):
    case = json.loads(input())
    letter, spent, calls, i = "", 0, [], 0
    while True:
        text, stop = case["pieces"][min(i, len(case["pieces"]) - 1)]
        limit = min(case["per_call"], case["room"] - spent)
        calls.append([len(letter), limit])
        if len(text) > 4 * limit:
            text, stop = text[:4 * limit], "length"
        spent += max(1, -(-len(text) // 4))
        more = new_part(letter, text)
        letter += more
        i += 1
        if stop == "end":
            whole = True
            break
        if not more or spent >= case["room"]:
            letter, whole = cut(letter), False
            break
    print(json.dumps({"text": letter, "whole": whole, "calls": calls}, sort_keys=True))
