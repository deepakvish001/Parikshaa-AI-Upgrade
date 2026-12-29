class Clock:
    def now(self):
        raise NotImplementedError


LEVEL = {"none": 0, "read": 1, "write": 2}


class Item:
    def __init__(self, name, is_folder, parent, owner=None):
        self.name, self.is_folder, self.parent = name, is_folder, parent
        self.top_owner = parent.owner() if parent else owner
        self.shared = {}
        self.inside = {}
        if parent:
            parent.inside[name] = self

    def path(self):
        at = self
        while at:
            yield at
            at = at.parent

    def owner(self):
        return self.top_owner

    def level_of(self, user):
        if user == self.owner():
            return LEVEL["write"]
        for at in self.path():
            if user in at.shared:
                return at.shared[user]
        return LEVEL["none"]

    def all_inside(self):
        found = [self]
        for item in found:
            found.extend(item.inside.values())
        return found


class Link:
    def __init__(self, item, maker, level, ends):
        self.item, self.maker, self.level, self.ends = item, maker, level, ends

    def level_on(self, item, now):
        if now >= self.ends or self.item not in item.path():
            return LEVEL["none"]
        return min(self.level, item.level_of(self.maker))


class Drive:
    def __init__(self, clock):
        self._clock = clock
        self._items = {}
        self._links = {}
        self._made = 0

    def open_space(self, user, folder):
        if folder in self._items:
            return False
        self._items[folder] = Item(folder, True, None, user)
        return True

    def add_folder(self, user, item, folder):
        return self._add(user, item, folder, True)

    def add_file(self, user, item, folder):
        return self._add(user, item, folder, False)

    def _add(self, user, name, folder, is_folder):
        if name in self._items or not self._open_folder(user, folder):
            return False
        self._items[name] = Item(name, is_folder, self._items[folder])
        return True

    def _open_folder(self, user, folder):
        return self.can(user, folder, "write") and self._items[folder].is_folder

    def share(self, user, item, other, right):
        found = self._items.get(item)
        if not found or found.owner() != user or other == user:
            return False
        found.shared[other] = LEVEL[right]
        return True

    def move(self, user, item, folder):
        if not self.can(user, item, "write") or not self._open_folder(user, folder):
            return False
        found, goal = self._items[item], self._items[folder]
        if not found.parent or found in goal.path():
            return False
        del found.parent.inside[item]
        found.parent = goal
        goal.inside[item] = found
        return True

    def remove(self, user, item):
        if not self.can(user, item, "write"):
            return False
        found = self._items[item]
        if found.parent:
            del found.parent.inside[item]
        gone = found.all_inside()
        for each in gone:
            del self._items[each.name]
        self._links = {k: link for k, link in self._links.items() if link.item not in gone}
        return True

    def can(self, user, item, right):
        found = self._items.get(item)
        return found is not None and found.level_of(user) >= LEVEL[right]

    def names_in(self, user, folder):
        if not self.can(user, folder, "read"):
            return []
        return sorted(n for n in self._items[folder].inside if self.can(user, n, "read"))

    def make_link(self, user, item, right, minutes):
        if not self.can(user, item, right):
            return ""
        self._made += 1
        name = f"link{self._made}"
        self._links[name] = Link(self._items[item], user, LEVEL[right], self._clock.now() + minutes)
        return name

    def cut_link(self, user, link):
        found = self._links.get(link)
        if not found or user not in (found.maker, found.item.owner()):
            return False
        del self._links[link]
        return True

    def can_by_link(self, link, item, right):
        found, asked = self._links.get(link), self._items.get(item)
        if not found or not asked:
            return False
        return found.level_on(asked, self._clock.now()) >= LEVEL[right]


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
