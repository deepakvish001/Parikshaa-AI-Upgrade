class Email:
    def __init__(self, to, cc, subject, lines):
        self._to, self._cc = list(to), list(cc)
        self._subject, self._lines = subject, list(lines)

    def show(self):
        to, cc, body = (" ".join(a) or "-" for a in (self._to, self._cc, self._lines))
        return f"to {to} cc {cc} subject {self._subject} body {body}"


class EmailBuilder:
    def __init__(self):
        self._to, self._cc, self._lines = [], [], []
        self._subject = "no-subject"

    def to(self, name):
        self._to.append(name)
        return self

    def cc(self, name):
        self._cc.append(name)
        return self

    def subject(self, word):
        self._subject = word
        return self

    def line(self, word):
        self._lines.append(word)
        return self

    def build(self):
        if not self._to:
            self.__init__()
            raise ValueError("an email needs a receiver")
        return Email(self._to, self._cc, self._subject, self._lines)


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
