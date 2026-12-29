# A part has describe(). A maker is a function: maker(list of parts) returns a new part.
class Container:
    def put(self, name, lifetime, needs, maker):
        return False  # TODO

    def check(self):
        return []

    def start(self):
        return False

    def serve(self, name):
        return None


# ---- The program around your classes. ----
made = 0


class Thing:
    def __init__(self, name, needs):
        global made
        made += 1
        self.text = f"{name}#{made}"
        if needs:
            self.text += "(" + ",".join(x.describe() for x in needs) + ")"

    def describe(self):
        return self.text


def main():
    box = Container()
    needs = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            box = Container()
        elif name == "put":
            needs[:] = a[3:]
            print("yes" if box.put(a[0], a[1], needs, lambda parts, label=a[0]: Thing(label, parts)) else "no")
            needs.clear()
        elif name == "check":
            print(" ".join(box.check()) or "-")
        elif name == "start":
            print("yes" if box.start() else "no")
        else:
            part = box.serve(a[0])
            print(part.describe() if part else "nothing")


main()
