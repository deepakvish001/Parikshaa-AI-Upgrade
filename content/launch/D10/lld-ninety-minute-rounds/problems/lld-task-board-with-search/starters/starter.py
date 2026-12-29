class Filter:
    def matches(self, task):
        raise NotImplementedError


class Task:
    def id(self):
        return ""

    def title(self):
        return ""

    def column(self):
        return ""


class HasWord(Filter):
    def __init__(self, word):
        pass  # TODO

    def matches(self, task):
        return False


class InColumn(Filter):
    def __init__(self, column):
        pass

    def matches(self, task):
        return False


class Both(Filter):
    def __init__(self, first, second):
        pass

    def matches(self, task):
        return False


class TaskBoard:
    def add_column(self, name, limit):
        return False

    def set_limit(self, name, limit):
        return False

    def add(self, id, column, title):
        return False

    def move(self, id, column):
        return False

    def tasks(self, column):
        return []

    def history(self, id):
        return []

    def search(self, filter):
        return []


# ---- The program around your classes. ----
class Longer(Filter):
    def __init__(self, words):
        self.words = words

    def matches(self, task):
        return len(task.title().split()) > self.words


def text(answer):
    if isinstance(answer, bool):
        return "yes" if answer else "no"
    words = " ".join(answer) or "-"
    answer.append("scribble")
    return words


def main():
    board, kept, out = TaskBoard(), {}, []
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name == "word":
            kept[a] = HasWord(rest[0])
        elif name == "in":
            kept[a] = InColumn(rest[0])
        elif name == "longer":
            kept[a] = Longer(int(rest[0]))
        elif name == "both":
            kept[a] = Both(kept[rest[0]], kept[rest[1]])
        elif name == "column":
            out.append(text(board.add_column(a, int(rest[0]))))
        elif name == "limit":
            out.append(text(board.set_limit(a, int(rest[0]))))
        elif name == "add":
            out.append(text(board.add(a, rest[0], " ".join(rest[2:]))))
        elif name == "move":
            out.append(text(board.move(a, rest[0])))
        elif name == "tasks":
            out.append(text(board.tasks(a)))
        elif name == "history":
            out.append(text(board.history(a)))
        else:
            out.append(text(board.search(kept[a])))
    print("\n".join(out))


main()
