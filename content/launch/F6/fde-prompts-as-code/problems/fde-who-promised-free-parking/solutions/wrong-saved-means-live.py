import json


class PromptBook:
    def __init__(self):
        self.texts, self.live, self.made = {}, {}, {}

    def save(self, name, text):
        versions = self.texts.setdefault(name, [])
        if text not in versions:
            versions.append(text)
            self.live[name] = len(versions)
        return versions.index(text) + 1

    def go_live(self, name, version):
        self.live[name] = version

    def use(self, answer_id, name):
        if name not in self.live:
            return None
        version = self.live[name]
        self.made[answer_id] = (name, version)
        return self.texts[name][version - 1]

    def source(self, answer_id):
        if answer_id not in self.made:
            return None
        name, version = self.made[answer_id]
        return {"name": name, "version": version}

    def answers(self, name, version):
        return [a for a, made in self.made.items() if made == (name, version)]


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
