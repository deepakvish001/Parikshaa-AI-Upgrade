import sys


def jukebox(commands):
    # each command is a list: ["ADD", x], ["NEXT", x], ["FLIP"] or ["PLAY"]
    songs = deque()
    flipped = False
    answers = []
    for command in commands:
        kind = command[0]
        if kind == "FLIP":  # viz: cmd
            flipped = not flipped
        elif kind == "PLAY":
            if not songs:
                answers.append(-1)
            elif flipped:
                answers.append(songs.pop())
            else:
                answers.append(songs.popleft())
        elif (kind == "ADD") != flipped:
            songs.append(int(command[1]))
        else:
            songs.appendleft(int(command[1]))
    answers.append(len(songs))
    return answers


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    print(*jukebox([line.split() for line in lines[1:q + 1]]), sep="\n")


from collections import deque

main()
