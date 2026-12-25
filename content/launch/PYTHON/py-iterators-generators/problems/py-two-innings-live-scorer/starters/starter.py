import sys


def innings(overs, target):
    # first yield the state, then receive one ball with each send
    yield ""


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    rules = [(int(data[1]), int(data[2])), (int(data[3]), int(data[4]))]
    games = []
    for overs, target in rules:
        game = innings(overs, target)
        next(game)
        games.append(game)
    for i in range(q):
        m = int(data[5 + 2 * i]) - 1
        event = data[6 + 2 * i]
        if event == "new":
            games[m] = innings(*rules[m])
            print(next(games[m]))
            continue
        try:
            print(games[m].send(event))
        except StopIteration as stop:
            print(stop.value or "closed")


main()
