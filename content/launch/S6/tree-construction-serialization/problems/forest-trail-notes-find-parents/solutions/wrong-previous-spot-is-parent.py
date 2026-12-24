import sys


def spot_parents(notes):
    # Return a list: the parent of spot 1, spot 2, ...
    parent = []
    waiting = [0]
    for x in notes:
        owner = waiting.pop()
        if x == 1:
            parent.append(len(parent))
            spot = len(parent)
            waiting.append(spot)
            waiting.append(spot)  # viz: new
    return parent


def main():
    data = sys.stdin.read().split()
    notes = [int(x) for x in data[1:]]
    print(*spot_parents(notes))


main()
