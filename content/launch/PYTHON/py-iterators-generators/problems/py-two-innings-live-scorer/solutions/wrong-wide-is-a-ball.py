import sys


def innings(overs, target):
    runs = wickets = balls = 0
    striker, other, coming = 1, 2, 3
    while True:
        ball = yield f"{runs}/{wickets} {balls} {striker}"
        if ball == "wd":
            runs += 1
            balls += 1
        else:
            balls += 1
            if ball == "W":
                wickets += 1
                striker = coming
                coming += 1
            else:
                runs += int(ball)
                if int(ball) % 2 == 1:
                    striker, other = other, striker
            if balls % 6 == 0:
                striker, other = other, striker
        if runs >= target:
            return f"WIN {runs}/{wickets} {balls}"
        if wickets == 10 or balls == 6 * overs:
            word = "TIE" if runs == target - 1 else "LOSS"
            return f"{word} {runs}/{wickets} {balls}"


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
