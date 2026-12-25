import sys


def note_entry(log, name, time):
    return log.setdefault(name, time)


def main():
    words = sys.stdin.read().split()
    q = int(words[0])
    log = {}
    for i in range(q):
        print(note_entry(log, words[1 + 2 * i], int(words[2 + 2 * i])))
    for name, first in log.items():
        print(name, first)


main()
