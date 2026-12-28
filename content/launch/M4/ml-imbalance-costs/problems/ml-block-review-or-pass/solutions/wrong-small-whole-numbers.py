import sys
import numpy as np


def plan_for_teams(amount, risk, anger, fee, share, teams):
    amount, risk = amount.astype(np.int32), risk.astype(np.int32)
    let_go = 100 * risk * amount
    stop = 100 * (100 - risk) * anger
    review = 10000 * fee + risk * (100 - share) * amount
    alone = np.minimum(let_go, stop)
    blocked = stop < let_go
    saving = alone - review
    order = np.argsort(-saving, kind="stable")
    useful = int((saving > 0).sum())
    given = np.minimum(teams, useful)
    saved = np.append(0, np.cumsum(saving[order]))[given]
    freed = np.append(0, np.cumsum(blocked[order]))[given]
    loss = (alone.sum() - saved) / 10000
    block = blocked.sum() - freed
    return loss, len(amount) - block - given, block, given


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
