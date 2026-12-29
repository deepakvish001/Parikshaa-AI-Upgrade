class Filter:
    def matches(self, task):
        raise NotImplementedError


class Task:
    def __init__(self, id, title):
        self._id, self._title = id, title
        self._past = []

    def id(self):
        return self._id

    def title(self):
        return self._title

    def column(self):
        return self._past[-1]

    def enter(self, column):
        self._past.append(column)

    def history(self):
        return list(self._past)


class HasWord(Filter):
    def __init__(self, word):
        self._word = word

    def matches(self, task):
        return self._word in task.title().split()


class InColumn(Filter):
    def __init__(self, column):
        self._column = column

    def matches(self, task):
        return task.column() == self._column


class Both(Filter):
    def __init__(self, first, second):
        self._first, self._second = first, second

    def matches(self, task):
        return self._first.matches(task) and self._second.matches(task)


class Column:
    def __init__(self, limit):
        self.limit = limit
        self.ids = []

    def is_full(self):
        return len(self.ids) >= self.limit


class TaskBoard:
    def __init__(self):
        self._columns = {}
        self._tasks = {}  # id -> task, in the order of adding

    def add_column(self, name, limit):
        if name in self._columns:
            return False
        self._columns[name] = Column(limit)
        return True

    def set_limit(self, name, limit):
        if name not in self._columns:
            return False
        self._columns[name].limit = limit
        return True

    def _has_room(self, column):
        return column in self._columns and not self._columns[column].is_full()

    def _put(self, task, column):
        self._columns[column].ids.append(task.id())
        task.enter(column)

    def add(self, id, column, title):
        if id in self._tasks or not self._has_room(column):
            return False
        self._tasks[id] = Task(id, title)
        self._put(self._tasks[id], column)
        return True

    def move(self, id, column):
        task = self._tasks.get(id)
        if task is None or task.column() == column or column not in self._columns:
            return False
        if id in self._columns[task.column()].ids:
            self._columns[task.column()].ids.remove(id)
        if not self._has_room(column):
            return False
        self._put(task, column)
        return True

    def tasks(self, column):
        return list(self._columns[column].ids) if column in self._columns else []

    def history(self, id):
        return self._tasks[id].history() if id in self._tasks else []

    def search(self, filter):
        return [task.id() for task in self._tasks.values() if filter.matches(task)]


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
