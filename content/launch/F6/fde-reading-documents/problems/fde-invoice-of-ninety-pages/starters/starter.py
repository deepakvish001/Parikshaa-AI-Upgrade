import sys
import json


class Model:
    """The model's side: it reads only the lines of one part and writes down each call."""

    def __init__(self, lines):
        self.lines, self.calls = lines, []

    def read(self, start, count):
        if not 0 <= start < len(self.lines) or count < 1:
            sys.exit("read(%d, %d): there is no such part" % (start, count))
        self.calls.append([start, count])
        if len(self.calls) > 5000:
            sys.exit("more than 5000 calls: does your loop end?")
        entries, now = [], None
        for i, line in enumerate(self.lines[start:start + count]):
            begins = line.startswith("* ")
            if not begins and not line.startswith("  "):
                continue
            text = line[2:].strip()
            if begins or now is None:
                now = {"first": i, "last": i, "goods": "", "pieces": None}
                entries.append(now)
            now["last"] = i
            if not begins and text.startswith("pieces "):
                now["pieces"] = int(text[7:])
            else:
                now["goods"] = (now["goods"] + " " + text).strip()
        return entries


def read_long(model, lines, size):
    # TODO: read in parts, keep what is whole
    return model.read(0, size)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model = Model(case["lines"])
        entries = read_long(model, case["lines"], case["size"])
        print(json.dumps({"calls": model.calls, "entries": entries}, sort_keys=True))


main()
