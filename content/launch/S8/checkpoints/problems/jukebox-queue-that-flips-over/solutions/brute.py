import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    songs = []
    for line in lines[1:q + 1]:
        word = line.split()
        if word[0] == "ADD":
            songs = songs + [word[1]]
        elif word[0] == "NEXT":
            songs = [word[1]] + songs
        elif word[0] == "FLIP":
            songs = songs[::-1]
        elif songs:
            print(songs[0])
            songs = songs[1:]
        else:
            print(-1)
    print(len(songs))


main()
