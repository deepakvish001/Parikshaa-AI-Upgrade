import sys


def top_changes(n, song):
    # Return (number of changes of the top spot, final top song).
    plays = {}
    top = song[0]
    changes = 0
    for i in range(n):
        s = song[i]
        plays[s] = plays.get(s, 0) + 1
        if s != top and plays[s] >= plays[top]:
            top = s
            changes += 1
    return changes, top


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*top_changes(n, data[1:1 + n]))


main()
