import sys
from collections import Counter


def main():
    data = list(map(int, sys.stdin.read().split()))
    song = data[1:]
    top = song[0]
    changes = 0
    for end in range(2, len(song) + 1):
        count = Counter(song[:end])
        most = max(count.values())
        if most > count[top]:
            top = max(count, key=count.get)
            changes += 1
    print(changes, top)


main()
