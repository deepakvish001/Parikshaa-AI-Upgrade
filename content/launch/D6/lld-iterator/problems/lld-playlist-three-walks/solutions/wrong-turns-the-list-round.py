class Song:
    def __init__(self, name, minutes):
        self.name, self.minutes = name, minutes


class SongFilter:
    def accepts(self, song):
        raise NotImplementedError


class SongWalk:
    def has_next(self):
        raise NotImplementedError

    def next(self):
        raise NotImplementedError


class EverySong(SongFilter):
    def accepts(self, song):
        return True


class PlaylistWalk(SongWalk):
    def __init__(self, songs, start, step, song_filter):
        self._songs, self._at, self._step = songs, start, step
        self._filter = song_filter

    def _inside(self):
        return 0 <= self._at < len(self._songs)

    def has_next(self):
        while self._inside() and not self._filter.accepts(self._songs[self._at]):
            self._at += self._step
        return self._inside()

    def next(self):
        if not self.has_next():
            return "none"
        song = self._songs[self._at]
        self._at += self._step
        return song.name


class Playlist:
    def __init__(self):
        self._songs = []

    def add(self, song):
        self._songs.append(song)

    def forward(self):
        return self.matching(EverySong())

    def backward(self):
        self._songs.reverse()
        return PlaylistWalk(self._songs, 0, 1, EverySong())

    def matching(self, song_filter):
        return PlaylistWalk(self._songs, 0, 1, song_filter)


# ---- The program around your classes. ----
class AtLeast(SongFilter):
    def __init__(self, minutes):
        self.minutes = minutes

    def accepts(self, song):
        return song.minutes >= self.minutes


class StartsWith(SongFilter):
    def __init__(self, letter):
        self.letter = letter

    def accepts(self, song):
        return song.name.startswith(self.letter)


def start(playlist, kind):
    if kind[0] == "forward":
        return playlist.forward()
    if kind[0] == "backward":
        return playlist.backward()
    return playlist.matching(AtLeast(int(kind[1])) if kind[0] == "long" else StartsWith(kind[1]))


def main():
    playlist = Playlist()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            playlist.add(Song(a[0], int(a[1])))
        elif name == "walk":
            walk, names = start(playlist, a), []
            while walk.has_next() and walk.has_next():
                names.append(walk.next())
            print(" ".join(names) or "-")
        else:
            walk = start(playlist, a[1:])
            print(" ".join([walk.next() for _ in range(int(a[0]))]))


main()
