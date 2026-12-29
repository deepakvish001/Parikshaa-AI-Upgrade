class Photo:
    def __init__(self, caption):
        self._caption = caption

    def caption(self):
        return self._caption

    def set_caption(self, text):
        self._caption = text


class Album:
    def __init__(self):
        self._photos = []
        self._notes = {}
        self._cover = None

    def add(self, photo):
        if photo in self._photos:
            return False
        self._photos.append(photo)
        self._notes[photo] = photo.caption()
        return True

    def remove(self, photo):
        if photo not in self._photos:
            return False
        self._photos.remove(photo)
        self._notes.pop(photo, None)
        if self._cover is photo:
            self._cover = None
        return True

    def set_note(self, photo, text):
        if photo not in self._photos:
            return False
        self._notes[photo] = text
        return True

    def captions(self):
        return [self._notes.get(photo) or photo.caption() for photo in self._photos]

    def set_cover(self, photo):
        if photo not in self._photos:
            return False
        self._cover = photo
        return True

    def cover(self):
        if self._cover is None and self._photos:
            return self._photos[0]
        return self._cover

    def copy(self):
        twin = Album()
        twin._photos = list(self._photos)
        twin._notes = dict(self._notes)
        twin._cover = self._cover
        return twin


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
