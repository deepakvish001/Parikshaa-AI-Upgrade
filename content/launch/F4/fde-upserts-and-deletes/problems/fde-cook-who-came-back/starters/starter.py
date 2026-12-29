import json


class WorkerBook:
    def __init__(self):
        # TODO: what do you keep for each code?
        pass
    def joined(self, code, name):
        return "new"
    def left(self, code, day):
        return False
    def working(self):
        return []
    def name_of(self, code):
        return None
    def left_on(self, code):
        return None


def main():
    methods = {"joined", "left", "working", "name_of", "left_on"}
    for _ in range(int(input())):
        book, answers = WorkerBook(), []
        for name, *rest in json.loads(input())["calls"]:
            assert name in methods
            answers.append(getattr(book, name)(*rest))
        print(json.dumps(answers, sort_keys=True))


main()
