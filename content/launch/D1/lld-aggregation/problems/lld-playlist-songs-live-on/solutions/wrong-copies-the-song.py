class Song:
    def __init__(self, title, seconds):
        self._title, self._seconds = title, seconds
        self._plays = 0

    def title(self):
        return self._title

    def seconds(self):
        return self._seconds

    def play(self):
        self._plays += 1

    def plays(self):
        return self._plays


class Playlist:
    def __init__(self):
        self._songs = []

    def add(self, song):
        self._songs.append(Song(song.title(), song.seconds()))

    def length(self):
        return sum(song.seconds() for song in self._songs)

    def play_all(self):
        for song in self._songs:
            song.play()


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
