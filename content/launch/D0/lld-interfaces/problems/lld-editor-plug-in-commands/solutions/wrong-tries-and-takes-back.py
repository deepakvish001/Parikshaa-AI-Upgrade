class Step:
    def __init__(self, name, word):
        self.name, self.word = name, word


class EditorCommand:
    def name(self):
        raise NotImplementedError

    def run(self, text, word):
        raise NotImplementedError


class Append(EditorCommand):
    def name(self):
        return "append"

    def run(self, text, word):
        return text + word


class Cut(EditorCommand):
    def name(self):
        return "cut"

    def run(self, text, word):
        return text.split(word)[0]


class Editor:
    def __init__(self):
        self._text = ""
        self._commands = {}
        self._unknown = []

    def install(self, command):
        name = command.name()
        if name in self._commands:
            return False
        self._commands[name] = command
        if name in self._unknown:
            self._unknown.remove(name)
        return True

    def remove(self, name):
        return self._commands.pop(name, None) is not None

    def run(self, steps):
        missing = [step.name for step in steps if step.name not in self._commands]
        for name in missing:
            if name not in self._unknown:
                self._unknown.append(name)
        before = self._text
        for step in steps:
            if step.name not in self._commands:
                self._text = before
                return False
            self._text = self._commands[step.name].run(self._text, step.word)
        return True

    def text(self):
        return self._text

    def names(self):
        return sorted(self._commands)

    def unknown(self):
        return list(self._unknown)


# ---- The program around your classes. ----
class Reverse(EditorCommand):
    def name(self):
        return "reverse"

    def run(self, text, word):
        return text[::-1]


class Stamp(EditorCommand):
    def __init__(self):
        self.runs = 0

    def name(self):
        return "stamp"

    def run(self, text, word):
        self.runs += 1
        return text + str(self.runs)


class Tag(EditorCommand):
    def __init__(self, name):
        self._name = name

    def name(self):
        return self._name

    def run(self, text, word):
        return self._name + text


def main():
    kinds = {"append": Append, "cut": Cut, "reverse": Reverse, "stamp": Stamp}
    editor = Editor()
    for _ in range(int(input())):
        word, *rest = input().split()
        if word == "new":
            editor = Editor()
        elif word in ("plug", "tag"):
            command = kinds[rest[0]]() if word == "plug" else Tag(rest[0])
            print("added" if editor.install(command) else "taken")
        elif word == "unplug":
            print("removed" if editor.remove(rest[0]) else "absent")
        elif word == "run":
            steps = [Step(rest[i], rest[i + 1]) for i in range(1, len(rest), 2)]
            print("done" if editor.run(steps) else "unknown")
        elif word == "text":
            print(editor.text() or "-")
        else:
            got = editor.names() if word == "names" else editor.unknown()
            print(" ".join(got) or "-")
            got.clear()


main()
