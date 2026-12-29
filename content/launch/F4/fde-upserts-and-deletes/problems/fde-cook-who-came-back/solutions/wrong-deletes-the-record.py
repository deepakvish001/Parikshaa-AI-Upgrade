import json


class WorkerBook:
    def __init__(self):
        self.book = {}

    def joined(self, code, name):
        row = self.book.get(code)
        if row is None:
            self.book[code] = {"name": name, "day": None}
            return "new"
        answer = "known" if row["day"] is None else "back"
        row["name"] = name
        row["day"] = None
        return answer

    def left(self, code, day):
        row = self.book.get(code)
        if row is None or row["day"] is not None:
            return False
        del self.book[code]
        return True

    def working(self):
        return sorted(code for code, row in self.book.items() if row["day"] is None)

    def name_of(self, code):
        row = self.book.get(code)
        return None if row is None else row["name"]

    def left_on(self, code):
        row = self.book.get(code)
        return None if row is None else row["day"]


def main():
    methods = {"joined", "left", "working", "name_of", "left_on"}
    for _ in range(int(input())):
        book, answers = WorkerBook(), []
        for name, *rest in json.loads(input())["calls"]:
            assert name in methods
            answers.append(getattr(book, name)(*rest))
        print(json.dumps(answers, sort_keys=True))


main()
