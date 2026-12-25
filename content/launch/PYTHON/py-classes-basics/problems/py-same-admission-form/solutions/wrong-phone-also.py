import sys


class Form:
    def __init__(self, name, cls, phone):
        self.name = name
        self.cls = cls
        self.phone = phone

    def __eq__(self, other):
        if not isinstance(other, Form):
            return NotImplemented
        return self.cls == other.cls and self.name.lower() == other.name.lower() and self.phone == other.phone


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    forms = []
    for k in range(1, n + 1):
        name, cls, phone = lines[k].split()
        forms.append(Form(name, int(cls), phone))
    for k in range(n + 1, n + q + 1):
        p = lines[k].split()
        a = forms[int(p[1]) - 1]
        if p[0] == "E":
            b = forms[int(p[2]) - 1]
            print(a == b, a != b)
        elif p[0] == "C":
            print(forms.count(a))
        elif p[0] == "F":
            print(forms.index(a) + 1)
        elif p[0] == "P":
            a.cls += 1
        else:
            b = forms[int(p[2]) - 1]
            print(a == (b.name, b.cls))
    print(forms.count(forms[0]))


main()
