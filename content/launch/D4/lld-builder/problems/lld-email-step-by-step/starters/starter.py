class Email:
    def __init__(self, to, cc, subject, lines):
        self._to, self._cc = list(to), list(cc)
        self._subject, self._lines = subject, list(lines)

    def show(self):
        to, cc, body = (" ".join(a) or "-" for a in (self._to, self._cc, self._lines))
        return f"to {to} cc {cc} subject {self._subject} body {body}"


class EmailBuilder:
    def to(self, name):
        return self  # TODO

    def cc(self, name):
        return self

    def subject(self, word):
        return self

    def line(self, word):
        return self

    def build(self):
        return Email([], [], "", [])


# ---- The program around your classes. ----
def main():
    drafts = {d: EmailBuilder() for d in "abc"}
    for _ in range(int(input())):
        name, d, *a = input().split()
        if name == "new":
            drafts[d] = EmailBuilder()
        elif name == "to":
            drafts[d].to(a[0])
        elif name == "cc":
            drafts[d].cc(a[0])
        elif name == "subject":
            drafts[d].subject(a[0])
        elif name == "line":
            drafts[d].line(a[0])
        elif name == "hurry":
            drafts[d].to(a[0]).subject(a[1]).line("reply-soon")
        else:
            try:
                print(drafts[d].build().show())
            except ValueError:
                print("refused")


main()
