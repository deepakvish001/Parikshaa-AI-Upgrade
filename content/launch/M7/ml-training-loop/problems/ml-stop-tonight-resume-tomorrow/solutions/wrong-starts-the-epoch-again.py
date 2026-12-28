import sys
import json

import numpy as np


class Run:
    def __init__(self, X, y, w, batch, rate, push, warm, dice):
        self.X, self.y = X, y
        self.batch, self.rate, self.push, self.warm = batch, rate, push, warm
        self.w = np.array(w, dtype=np.float64)
        self.speed = np.zeros_like(self.w)
        self.order = np.arange(len(X))
        self.place = 0
        self.dice = dice
        self.steps = 0
        self.gathered = 0.0
        self.best_loss = float("inf")
        self.best_w = self.w.copy()

    def shuffle(self):
        for i in range(len(self.order) - 1, 0, -1):
            self.dice = self.dice * 48271 % 2147483647
            j = self.dice % (i + 1)
            self.order[i], self.order[j] = self.order[j], self.order[i]

    def step(self):
        if self.place == 0:
            self.shuffle()
        rows = self.order[self.place:self.place + self.batch]
        miss = self.X[rows] @ self.w - self.y[rows]
        self.gathered += float(miss @ miss)
        self.steps += 1
        self.speed *= self.push
        self.speed += 2.0 * self.X[rows].T @ miss / len(rows)
        self.w -= self.rate * min(1.0, self.steps / self.warm) * self.speed
        self.place += len(rows)
        if self.place == len(self.X):
            loss = self.gathered / len(self.X)
            if loss < self.best_loss:
                self.best_loss = loss
                self.best_w[:] = self.w
            self.gathered = 0.0
            self.place = 0


def pack(run):
    return {
        "w": run.w.tolist(),
        "speed": run.speed.tolist(),
        "order": run.order.tolist(),
        "place": run.place,
        "dice": run.dice,
        "steps": run.steps,
        "gathered": run.gathered,
        "best_loss": run.best_loss,
        "best_w": run.best_w.tolist(),
    }


def unpack(state, X, y, settings):
    run = Run(X, y, **settings)
    run.w = np.array(state["w"], dtype=np.float64)
    run.speed = np.array(state["speed"], dtype=np.float64)
    run.order = np.array(state["order"], dtype=np.int64)
    run.place = 0
    run.gathered = 0.0
    run.dice = state["dice"]
    run.steps = state["steps"]
    run.gathered = state["gathered"]
    run.best_loss = state["best_loss"]
    run.best_w = np.array(state["best_w"], dtype=np.float64)
    return run


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, batch = [int(v) for v in data[at:at + 3]]
        rate, push = float(data[at + 3]), float(data[at + 4])
        warm, dice, total, k = [int(v) for v in data[at + 5:at + 9]]
        at += 9
        w = [float(v) for v in data[at:at + d]]
        at += d
        cuts = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(k)]
        at += 2 * k
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X, y = table[:, :d], table[:, d]
        settings = {"w": w, "batch": batch, "rate": rate, "push": push, "warm": warm, "dice": dice}
        run, now = Run(X, y, **settings), 0
        for save, crash in cuts:
            for _ in range(save - now):
                run.step()
            state = pack(run)
            for _ in range(crash - save):
                run.step()
            run, now = unpack(json.loads(json.dumps(state)), X, y, settings), save
        for _ in range(total - now):
            run.step()
        for row in (run.w, run.speed, run.best_w):
            print(" ".join("%.6f" % v for v in row))
        best = -1.0 if run.best_loss == float("inf") else run.best_loss
        print("%.6f %.6f %d %d" % (best, run.gathered, run.place, run.steps))


main()
