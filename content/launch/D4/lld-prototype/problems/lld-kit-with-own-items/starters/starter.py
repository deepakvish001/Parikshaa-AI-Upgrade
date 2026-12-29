class Item:
    def __init__(self, name, count):
        self.name = name
        self.count = count

    def use(self, n):
        if n > self.count:
            return False
        self.count -= n
        return True


class Kit:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def add(self, item):
        return False

    def find(self, name):
        return None

    def remove(self, name):
        return False

    def items(self):
        return []

    def clone(self, name):
        return Kit(name)


# ---- The program around your classes. ----
def main():
    kits = {}
    yes_no = {True: "yes", False: "no"}
    for _ in range(int(input())):
        name, kit, *a = input().split()
        if name == "kit":
            kits[kit] = Kit(kit)
        elif name == "clone":
            kits[a[0]] = kits[kit].clone(a[0])
        elif name == "add":
            print(yes_no[kits[kit].add(Item(a[0], int(a[1])))])
        elif name == "use":
            item = kits[kit].find(a[0])
            print("none" if item is None else yes_no[item.use(int(a[1]))])
        elif name == "remove":
            print(yes_no[kits[kit].remove(a[0])])
        else:
            listed = kits[kit].items()
            words = [f"{item.name}:{item.count}" for item in listed]
            print(kits[kit].name(), " ".join(words) or "-")
            listed.clear()


main()
