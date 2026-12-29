class ClassRegister:
    def __init__(self):
        pass  # TODO

    def add(self, name):
        return False

    def remove(self, name):
        return False

    def roll_number(self, name):
        return 0

    def names(self):
        return []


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
