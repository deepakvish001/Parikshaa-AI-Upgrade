import sys
from collections import OrderedDict


class OfflineShelf:
    def __init__(self, slots):
        self.slots = slots
        self.minute = {}
        self.uses = {}
        self.group = {}
        self.fewest = 0

    def bump(self, video):
        c = self.uses[video]
        del self.group[c][video]
        if not self.group[c] and self.fewest == c:
            self.fewest = c + 1
        self.uses[video] = c + 1
        self.group.setdefault(c + 1, OrderedDict())[video] = True

    def download(self, video, minute):
        removed = -1
        if video in self.uses:
            self.bump(video)
        else:
            if len(self.uses) == self.slots:
                removed = self.group[self.fewest].popitem(last=False)[0]
                del self.uses[removed]
                del self.minute[removed]
            self.uses[video] = 1
            self.group.setdefault(1, OrderedDict())[video] = True
            self.fewest = 1
        self.minute[video] = minute  # viz: down
        return removed

    def resume(self, video):
        if video not in self.uses:
            return -1
        self.bump(video)
        found = self.minute[video]
        return found  # viz: res


def main():
    data = iter(sys.stdin.read().split())
    shelf = OfflineShelf(int(next(data)))
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        video = int(next(data))
        if op == "D":
            out.append(shelf.download(video, int(next(data))))
        else:
            out.append(shelf.resume(video))
    print("\n".join(map(str, out)))


main()
