import json


class PromptBook:
    def __init__(self):
        pass
    def save(self, name, text):
        return 0
    def go_live(self, name, version):
        pass
    def use(self, answer_id, name):
        return None
    def source(self, answer_id):
        return None
    def answers(self, name, version):
        return []


def main():
    for _ in range(int(input())):
        book, out = PromptBook(), []
        for step in json.loads(input()):
            result = getattr(book, step[0])(*step[1:])
            if step[0] == "answers":
                result = sorted(result)
            if step[0] != "go_live":
                out.append(result)
        print(json.dumps(out, sort_keys=True))


main()
