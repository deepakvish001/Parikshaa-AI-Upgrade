class Photo:
    def __init__(self, caption):
        pass  # TODO

    def caption(self):
        return ""

    def set_caption(self, text):
        pass


class Album:
    def add(self, photo):
        return False

    def remove(self, photo):
        return False

    def set_note(self, photo, text):
        return False

    def captions(self):
        return []

    def set_cover(self, photo):
        return False

    def cover(self):
        return None

    def copy(self):
        return Album()


# ---- The program around your classes. ----
def main():
    photos, albums = {}, {}
    on_pair = {"add": "add", "remove": "remove", "cover": "set_cover", "note": "set_note"}
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name in ("photo", "album"):
            if a in (photos if name == "photo" else albums):
                print("taken")
            elif name == "photo":
                photos[a] = Photo(rest[0])
            else:
                albums[a] = Album()
        elif a not in (photos if name == "caption" else albums):
            print("unknown")
        elif name == "caption":
            photos[a].set_caption(rest[0])
        elif name in on_pair:
            if rest[0] not in photos:
                print("unknown")
            else:
                call = getattr(albums[a], on_pair[name])
                print("yes" if call(photos[rest[0]], *rest[1:]) else "no")
        elif name == "show":
            print(" ".join(albums[a].captions()) or "-")
        elif name == "front":
            front = albums[a].cover()
            names = [p for p in photos if photos[p] is front]
            print("nothing" if front is None else names[0] if names else "stranger")
        elif name == "copy":
            if rest[0] in albums:
                print("taken")
            else:
                albums[rest[0]] = albums[a].copy()
        else:
            del albums[a]


main()
