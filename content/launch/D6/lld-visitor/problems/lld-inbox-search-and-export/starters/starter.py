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
    def add(self, message):
        pass  # TODO

    def visit(self, visitor):
        pass


class CountVisitor(MessageVisitor):
    def visit_text(self, message):
        pass

    def visit_voice(self, message):
        pass

    def visit_forward(self, message):
        pass

    def texts(self):
        return 0

    def voices(self):
        return 0

    def forwards(self):
        return 0


class SearchVisitor(MessageVisitor):
    def __init__(self, word):
        pass

    def visit_text(self, message):
        pass

    def visit_voice(self, message):
        pass

    def visit_forward(self, message):
        pass

    def found(self):
        return []


class ExportVisitor(MessageVisitor):
    def visit_text(self, message):
        pass

    def visit_voice(self, message):
        pass

    def visit_forward(self, message):
        pass

    def lines(self):
        return []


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
