class ClassRegister:
    def __init__(self):
        self._names = []
        self._copy = []

    def add(self, name):
        if name in self._names:
            return False
        self._names.append(name)
        self._copy = list(self._names)
        return True

    def remove(self, name):
        if name not in self._names:
            return False
        self._names.remove(name)
        self._copy = list(self._names)
        return True

    def roll_number(self, name):
        return self._names.index(name) + 1 if name in self._names else 0

    def names(self):
        return self._copy


# ---- The program around your classes. ----
def main():
    register, mine = ClassRegister(), []
    for _ in range(int(input())):
        name, *who = input().split()
        if name == "new":
            register = ClassRegister()
        elif name == "add":
            print("yes" if register.add(who[0]) else "no")
        elif name == "remove":
            print("yes" if register.remove(who[0]) else "no")
        elif name == "roll":
            print(register.roll_number(who[0]))
        elif name == "write":
            mine.append(who[0])
        elif name == "cut":
            if mine:
                mine.pop(0)
        else:
            if name == "names":
                mine = register.names()
            print(" ".join(mine) or "-")


main()
