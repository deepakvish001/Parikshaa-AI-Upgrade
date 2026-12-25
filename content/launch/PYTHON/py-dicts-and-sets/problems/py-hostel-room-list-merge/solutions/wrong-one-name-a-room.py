import sys


def merge_lists(old, changes):
    merged = dict(old)
    for name, room in changes.items():
        if room == 0:
            merged.pop(name, None)
        else:
            merged[name] = room
    return merged


def by_room(current):
    last = {room: name for name, room in current.items()}
    return {room: [name] for room, name in last.items()}


def main():
    words = sys.stdin.read().split()
    n, m = int(words[0]), int(words[1])
    old = {words[2 + 2 * i]: int(words[3 + 2 * i]) for i in range(n)}
    base = 2 + 2 * n
    changes = {words[base + 2 * i]: int(words[base + 1 + 2 * i]) for i in range(m)}
    old_before, changes_before = list(old.items()), list(changes.items())
    current = merge_lists(old, changes)
    if not current:
        print("nobody")
    for name, room in current.items():
        print(name, room)
    for room, names in by_room(current).items():
        print(f"{room}:", " ".join(names))
    if list(old.items()) != old_before or list(changes.items()) != changes_before:
        print("an input list was changed")


main()
