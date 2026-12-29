import sys
import json


class Model:
    """Plays the model: it answers from a list of pieces, and one token is 4 characters."""

    def __init__(self, pieces):
        self.pieces, self.calls = pieces, []

    def go_on(self, so_far, limit):
        if limit < 1:
            sys.exit("a call needs a limit of at least 1 token")
        if len(self.calls) > 5000:
            sys.exit("more than 5000 calls: does your loop end?")
        text, stop = self.pieces[min(len(self.calls), len(self.pieces) - 1)]
        self.calls.append([len(so_far), limit])
        if len(text) > 4 * limit:
            text, stop = text[:4 * limit], "length"
        return {"text": text, "stop": stop, "used": max(1, (len(text) + 3) // 4)}


def write_letter(model, per_call, room):
    letter = ""
    while room > 0:
        piece = model.go_on(letter, min(per_call, room))
        room -= piece["used"]
        new = piece["text"].strip()
        for k in range(min(len(letter), len(new)), 7, -1):
            if letter.endswith(new[:k]):
                new = new[k:]
                break
        letter += new
        if piece["stop"] == "end":
            return {"text": letter, "whole": True}
        if not new:
            break
    last = max(letter.rfind(mark) for mark in ".!?")
    return {"text": letter[:last + 1], "whole": False}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model = Model(case["pieces"])
        got = write_letter(model, case["per_call"], case["room"])
        print(json.dumps({"text": got["text"], "whole": got["whole"], "calls": model.calls}, sort_keys=True))


main()
