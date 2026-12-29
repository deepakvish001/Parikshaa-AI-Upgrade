class Song:
    def __init__(self, title, seconds):
        pass  # TODO

    def title(self):
        return ""

    def seconds(self):
        return 0

    def play(self):
        pass

    def plays(self):
        return 0


class Playlist:
    def add(self, song):
        pass

    def length(self):
        return 0

    def play_all(self):
        pass


# ---- The program around your classes. ----
def main():
    songs, lists = {}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        on_song = name in ("play", "plays")
        if name in ("song", "list"):
            if a[0] in (songs if name == "song" else lists):
                print("taken")
            elif name == "song":
                songs[a[0]] = Song(a[0], int(a[1]))
            else:
                lists[a[0]] = Playlist()
        elif a[0] not in (songs if on_song else lists) or (name == "add" and a[1] not in songs):
            print("unknown")
        elif name == "add":
            lists[a[0]].add(songs[a[1]])
        elif name == "playall":
            lists[a[0]].play_all()
        elif name == "length":
            print(lists[a[0]].length())
        elif name == "play":
            songs[a[0]].play()
        elif name == "plays":
            print(songs[a[0]].plays())
        else:
            del lists[a[0]]


main()
