import json

FIELDS = ("name", "phone", "power")


class Cards:
    # TODO: keep the cards so that every merge can be undone
    def add(self, number, fields):
        pass
    def visit(self, number, note):
        pass
    def set(self, number, field, value):
        pass
    def merge(self, keep, gone):
        return None
    def show(self, number):
        return {"number": number, "name": None, "phone": None, "power": None, "visits": []}
    def undo(self, merge):
        return None


def main():
    for _ in range(int(input())):
        cards, said = Cards(), []
        for name, *args in json.loads(input())["ops"]:
            got = getattr(cards, name)(*args)
            if name in ("merge", "show", "undo"):
                said.append(got)
        print(json.dumps(said, sort_keys=True))


main()
