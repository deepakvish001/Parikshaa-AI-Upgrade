class Catalogue:
    # TODO: add classes of your own where they help
    def add_artist(self, name):
        return False

    def add_album(self, title, artist):
        return False

    def add_compilation(self, title):
        return False

    def add_track(self, track, album):
        return False

    def add_guest(self, track, artist):
        return False

    def include(self, track, compilation):
        return False

    def delete_album(self, title):
        return False

    def delete_artist(self, name):
        return False

    def tracks(self, title):
        return []

    def artists(self, track):
        return []

    def albums(self, artist):
        return []

    def all_tracks(self):
        return []

    def has_album(self, title):
        return False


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
