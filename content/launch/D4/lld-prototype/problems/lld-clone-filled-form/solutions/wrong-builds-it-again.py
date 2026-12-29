class Office:
    def address_of(self, school):
        raise NotImplementedError


import copy


class Form:
    def __init__(self, office, school):
        self._name = "-"
        self._grade = 0
        self._office = office
        self._school = school
        self._address = office.address_of(school)

    def set_name(self, name):
        self._name = name

    def set_grade(self, grade):
        self._grade = grade

    def text(self):
        return f"{self._name} {self._grade} {self._school} {self._address}"

    def clone(self):
        twin = Form(self._office, self._school)
        twin.set_name(self._name)
        twin.set_grade(self._grade)
        return twin


# ---- The program around your classes. ----
class CityOffice(Office):
    def __init__(self):
        self.places = {}
        self.calls = 0

    def address_of(self, school):
        self.calls += 1
        return self.places.get(school, "main-road")


def main():
    office = CityOffice()
    forms = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "fill":
            forms.append(Form(office, a[0]))
        elif name == "clone":
            forms.append(forms[int(a[0]) - 1].clone())
        elif name == "name":
            forms[int(a[0]) - 1].set_name(a[1])
        elif name == "grade":
            forms[int(a[0]) - 1].set_grade(int(a[1]))
        elif name == "text":
            print(forms[int(a[0]) - 1].text())
        elif name == "move":
            office.places[a[0]] = a[1]
        else:
            print(office.calls)


main()
