import sys
from collections import OrderedDict


class OpenApps:
    def __init__(self, limit):
        self.limit = limit
        self.apps = OrderedDict()

    def open_app(self, app):
        apps = self.apps
        closed = -1
        if app in apps:
            apps.move_to_end(app)
        else:
            apps[app] = True
            if len(apps) > self.limit:
                closed = apps.popitem(last=False)[0]
        return closed  # viz: open

    def close_app(self, app):
        apps = self.apps
        was_open = 0
        if app in apps:
            del apps[app]
            was_open = 1
        return was_open  # viz: close

    def previous_app(self):
        apps = self.apps
        if len(apps) < 2:
            return -1
        newest_first = reversed(apps)
        next(newest_first)
        second = next(newest_first)
        return second  # viz: prev


def main():
    data = iter(sys.stdin.read().split())
    phone = OpenApps(int(next(data)))
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "O":
            out.append(phone.open_app(int(next(data))))
        elif op == "C":
            out.append(phone.close_app(int(next(data))))
        else:
            out.append(phone.previous_app())
    print("\n".join(map(str, out)))


main()
