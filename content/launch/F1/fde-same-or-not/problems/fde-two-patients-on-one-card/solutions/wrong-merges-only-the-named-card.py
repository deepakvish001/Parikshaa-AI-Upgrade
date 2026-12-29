import json

FIELDS = ("name", "phone", "power")


class Cards:
    def __init__(self):
        self.cards, self.merges, self.count = {}, [], 0

    def add(self, number, fields):
        self.cards[number] = {"fields": dict(fields), "notes": [], "into": None, "inside": []}

    def living(self, number):
        while self.cards[number]["into"] is not None:
            number = self.cards[number]["into"]
        return number

    def visit(self, number, note):
        self.count += 1
        self.cards[number]["notes"].append((self.count, note))

    def set(self, number, field, value):
        self.cards[self.living(number)]["fields"][field] = value

    def merge(self, keep, gone):
        keep = self.living(keep)
        if keep == self.living(gone):
            return None
        if self.cards[gone]["into"] is not None:
            self.cards[self.cards[gone]["into"]]["inside"].remove(gone)
        self.cards[gone]["into"] = keep
        self.cards[keep]["inside"].append(gone)
        self.merges.append((keep, gone, self.count))
        return len(self.merges)

    def view(self, number):
        card = self.cards[number]
        fields, notes = dict(card["fields"]), list(card["notes"])
        for child in card["inside"]:
            below, more = self.view(child)
            notes += more
            for f in FIELDS:
                if fields[f] is None:
                    fields[f] = below[f]
        return fields, notes

    def show(self, number):
        number = self.living(number)
        fields, notes = self.view(number)
        return {"number": number, "visits": [note for _, note in sorted(notes)], **fields}

    def undo(self, merge):
        if not 1 <= merge <= len(self.merges) or self.merges[merge - 1] is None:
            return None
        keep, gone, since = self.merges[merge - 1]
        self.merges[merge - 1] = None
        self.cards[gone]["into"] = None
        if gone in self.cards[keep]["inside"]:
            self.cards[keep]["inside"].remove(gone)
        return [note for at, note in self.cards[keep]["notes"] if at > since]


def main():
    for _ in range(int(input())):
        cards, said = Cards(), []
        for name, *args in json.loads(input())["ops"]:
            got = getattr(cards, name)(*args)
            if name in ("merge", "show", "undo"):
                said.append(got)
        print(json.dumps(said, sort_keys=True))


main()
