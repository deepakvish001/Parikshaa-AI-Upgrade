class MessageVisitor:
    def visit_text(self, message):
        raise NotImplementedError

    def visit_voice(self, message):
        raise NotImplementedError

    def visit_forward(self, message):
        raise NotImplementedError


class TextMessage:
    def __init__(self, sender, words):
        self.sender, self.words = sender, words

    def accept(self, visitor):
        visitor.visit_text(self)


class VoiceMessage:
    def __init__(self, sender, seconds):
        self.sender, self.seconds = sender, seconds

    def accept(self, visitor):
        visitor.visit_voice(self)


class ForwardMessage:
    def __init__(self, sender, inner):
        self.sender, self.inner = sender, inner

    def accept(self, visitor):
        visitor.visit_forward(self)


class Inbox:
    def __init__(self):
        self._messages = []

    def add(self, message):
        self._messages.append(message)

    def visit(self, visitor):
        for message in self._messages:
            message.accept(visitor)


class CountVisitor(MessageVisitor):
    def __init__(self):
        self._texts = self._voices = self._forwards = 0

    def visit_text(self, message):
        self._texts += 1

    def visit_voice(self, message):
        self._voices += 1

    def visit_forward(self, message):
        self._forwards += 1
        message.inner.accept(self)

    def texts(self):
        return self._texts

    def voices(self):
        return self._voices

    def forwards(self):
        return self._forwards


class SearchVisitor(MessageVisitor):
    def __init__(self, word):
        self._word = word
        self._place = 0
        self._found = []

    def _next(self, holds):
        self._place += 1
        if holds:
            self._found.append(self._place)

    def visit_text(self, message):
        self._next(self._word in message.words)

    def visit_voice(self, message):
        self._next(False)

    def visit_forward(self, message):
        inside = SearchVisitor(self._word)
        message.inner.accept(inside)
        self._next(bool(inside.found()))

    def found(self):
        return list(self._found)


class ExportVisitor(MessageVisitor):
    def __init__(self):
        self._lines = []

    def visit_text(self, message):
        self._lines.append(f"{message.sender}:{'+'.join(message.words)}")

    def visit_voice(self, message):
        self._lines.append(f"{message.sender}:[{message.seconds}s]")

    def visit_forward(self, message):
        inside = ExportVisitor()
        message.inner.accept(inside)
        self._lines.append(f"{message.sender}>{inside.lines()[0]}")

    def lines(self):
        return list(self._lines)


# ---- The program around your classes. ----
class PeopleVisitor(MessageVisitor):
    def __init__(self):
        self.people = set()

    def visit_text(self, message):
        self.people.add(message.sender)

    def visit_voice(self, message):
        self.people.add(message.sender)

    def visit_forward(self, message):
        self.people.add(message.sender)
        message.inner.accept(self)


def main():
    boxes = {"main": Inbox()}
    sent = {"main": []}
    at = "main"

    def put(message):
        sent[at].append(message)
        boxes[at].add(message)

    def show(items):
        print(" ".join(str(x) for x in items) or "-")

    for _ in range(int(input())):
        name, *a = input().split()
        if name == "inbox":
            at = a[0]
            if at not in boxes:
                boxes[at], sent[at] = Inbox(), []
        elif name == "text":
            put(TextMessage(a[0], a[2:]))
        elif name == "voice":
            put(VoiceMessage(a[0], int(a[1])))
        elif name == "forward":
            put(ForwardMessage(a[0], sent[at][int(a[1]) - 1]))
        elif name == "count":
            v = CountVisitor()
            boxes[at].visit(v)
            show([v.texts(), v.voices(), v.forwards()])
        elif name == "export":
            v = ExportVisitor()
            boxes[at].visit(v)
            v.lines().append("scribble")  # the caller's own list
            show(v.lines())
        elif name == "people":
            v = PeopleVisitor()
            boxes[at].visit(v)
            show(sorted(v.people))
        else:
            v = SearchVisitor(a[0])
            for box in [boxes[at]] if name == "search" else boxes.values():
                box.visit(v)
            v.found().append(0)
            show(v.found())


main()
