class Clock:
    def now(self):
        raise NotImplementedError


class Drive:
    def __init__(self, clock):
        pass  # TODO

    def open_space(self, user, folder):
        return False

    def add_folder(self, user, item, folder):
        return False

    def add_file(self, user, item, folder):
        return False

    def share(self, user, item, other, right):
        return False

    def move(self, user, item, folder):
        return False

    def remove(self, user, item):
        return False

    def can(self, user, item, right):
        return False

    def names_in(self, user, folder):
        return []

    def make_link(self, user, item, right, minutes):
        return ""

    def cut_link(self, user, link):
        return False

    def can_by_link(self, link, item, right):
        return False


# ---- The program around your classes. ----
class HandClock(Clock):
    minute = 0

    def now(self):
        return self.minute


def main():
    clock = HandClock()
    drives = {"main": Drive(clock)}
    d = drives["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "drive":
            if a[0] not in drives:
                drives[a[0]] = Drive(clock)
            d = drives[a[0]]
        elif name == "pass":
            clock.minute += int(a[0])
        elif name == "names":
            print(" ".join(d.names_in(*a)) or "-")
        elif name == "link":
            print(d.make_link(a[0], a[1], a[2], int(a[3])) or "denied")
        else:
            call = {"space": d.open_space, "folder": d.add_folder, "file": d.add_file, "share": d.share,
                    "move": d.move, "remove": d.remove, "can": d.can, "cut": d.cut_link, "bylink": d.can_by_link}
            print("yes" if call[name](*a) else "no")


main()
