class Track:
    def __init__(self, name, artist):
        self.name = name
        self.artists = [artist]


class Album:
    def __init__(self, title, owner=None):
        self.title, self.owner = title, owner  # no owner: a compilation
        self.tracks = []


class Catalogue:
    def __init__(self):
        self._artists = set()
        self._albums = {}
        self._tracks = {}

    def add_artist(self, name):
        if name in self._artists:
            return False
        self._artists.add(name)
        return True

    def add_album(self, title, artist):
        return artist in self._artists and self._add(Album(title, artist))

    def add_compilation(self, title):
        return self._add(Album(title))

    def _add(self, album):
        if album.title in self._albums:
            return False
        self._albums[album.title] = album
        return True

    def add_track(self, track, album):
        home = self._albums.get(album)
        if track in self._tracks or home is None or home.owner is None:
            return False
        self._tracks[track] = Track(track, home.owner)
        home.tracks.append(self._tracks[track])
        return True

    def add_guest(self, track, artist):
        found = self._tracks.get(track)
        if found is None or artist not in self._artists or artist in found.artists:
            return False
        found.artists.append(artist)
        return True

    def include(self, track, compilation):
        found, album = self._tracks.get(track), self._albums.get(compilation)
        if found is None or album is None or album.owner is not None or found in album.tracks:
            return False
        album.tracks.append(found)
        return True

    def delete_album(self, title):
        if title not in self._albums:
            return False
        del self._albums[title]
        self._clean_up()
        return True

    def delete_artist(self, name):
        if name not in self._artists:
            return False
        self._artists.remove(name)
        self._albums = {t: a for t, a in self._albums.items() if a.owner != name}
        for track in self._tracks.values():
            if name in track.artists:
                track.artists.remove(name)
        self._clean_up()
        return True

    def _clean_up(self):
        self._albums = {t: a for t, a in self._albums.items() if a.owner or a.tracks}
        for track in list(self._tracks.values()):
            homes = [album for album in self._albums.values() if track in album.tracks]
            if track.artists and homes:
                continue
            del self._tracks[track.name]
            for album in homes:
                album.tracks.remove(track)
                if not album.tracks:
                    del self._albums[album.title]

    def tracks(self, title):
        return [t.name for t in self._albums[title].tracks] if title in self._albums else []

    def artists(self, track):
        return list(self._tracks[track].artists) if track in self._tracks else []

    def albums(self, artist):
        return [a.title for a in self._albums.values()
                if a.owner == artist or any(artist in t.artists for t in a.tracks)]

    def all_tracks(self):
        return list(self._tracks)

    def has_album(self, title):
        return title in self._albums


# ---- The program around your class. ----
def main():
    both = [Catalogue(), Catalogue()]
    now = both[0]
    calls = {"artist": "add_artist", "album": "add_album", "comp": "add_compilation", "track": "add_track",
             "guest": "add_guest", "delalbum": "delete_album", "delartist": "delete_artist",
             "all": "all_tracks", "has": "has_album"}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "use":
            now = both[int(a[0]) - 1]
            continue
        got = getattr(now, calls.get(name, name))(*a)
        if isinstance(got, bool):
            print("yes" if got else "no")
        else:
            print(" ".join(got) or "-")


main()
