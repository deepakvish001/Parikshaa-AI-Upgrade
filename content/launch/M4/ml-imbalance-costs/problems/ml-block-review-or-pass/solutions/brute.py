import sys


def plan_for_teams(amount, risk, anger, fee, share, teams):
    answers = []
    for team in teams:
        action, loss, review = [], [], []
        for a, r in zip(amount, risk):
            let_go = r * a * 100
            stop = (100 - r) * anger * 100
            action.append("block" if stop < let_go else "pass")
            loss.append(min(let_go, stop))
            review.append(fee * 10000 + r * (100 - share) * a)
        for _ in range(team):
            best, who = 0, -1
            for i in range(len(amount)):
                if action[i] != "review" and loss[i] - review[i] > best:
                    best, who = loss[i] - review[i], i
            if who < 0:
                break
            action[who] = "review"
            loss[who] = review[who]
        answers.append((sum(loss) / 10000, action.count("pass"), action.count("block"), action.count("review")))
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, anger, fee, share = data[at:at + 5]
        at += 5
        amount = data[at:at + n]
        risk = data[at + n:at + 2 * n]
        teams = data[at + 2 * n:at + 2 * n + q]
        at += 2 * n + q
        for row in plan_for_teams(amount, risk, anger, fee, share, teams):
            print("%.4f %d %d %d" % row)


main()
