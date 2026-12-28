import sys
import numpy as np


def plan_for_teams(amount, risk, anger, fee, share, teams):
    alone, blocked, saving = [], [], []
    for a, r in zip(amount.tolist(), risk.tolist()):
        let_go, stop = 100 * r * a, 100 * (100 - r) * anger
        alone.append(min(let_go, stop))
        blocked.append(stop < let_go)
        saving.append(alone[-1] - 10000 * fee - r * (100 - share) * a)
    order = sorted(range(len(alone)), key=lambda i: -saving[i])
    losses, passes, blocks, reviews = [], [], [], []
    for team in teams.tolist():
        loss, block, given = sum(alone), sum(blocked), 0
        for i in order[:team]:
            if saving[i] <= 0:
                break
            loss -= saving[i]
            block -= blocked[i]
            given += 1
        losses.append(loss / 10000)
        passes.append(len(alone) - block - given)
        blocks.append(block)
        reviews.append(given)
    return losses, passes, blocks, reviews


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, anger, fee, share = (int(v) for v in data[at:at + 5])
        at += 5
        amount = data[at:at + n].copy()
        risk = data[at + n:at + 2 * n].copy()
        teams = data[at + 2 * n:at + 2 * n + q].copy()
        at += 2 * n + q
        for row in zip(*plan_for_teams(amount, risk, anger, fee, share, teams)):
            print("%.4f %d %d %d" % row)


main()
