class ClassRegister:
    def __init__(self):
        self._names = []
        self._rolls = {}

    def add(self, name):
        if name in self._names:
            return False
        self._names.append(name)
        self._rolls[name] = len(self._names)
        return True

    def remove(self, name):
        if name not in self._names:
            return False
        self._names.remove(name)
        return True

    def roll_number(self, name):
        return self._rolls[name] if name in self._names else 0

    def names(self):
        return list(self._names)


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
