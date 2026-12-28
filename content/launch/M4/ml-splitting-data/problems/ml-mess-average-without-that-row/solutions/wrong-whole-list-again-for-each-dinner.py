import sys
import numpy as np


def judge_by_others(mess, rice, fallback):
    # walks through the whole list again for every dinner
    mess = mess.tolist()
    rice = rice.tolist()
    n = len(mess)
    guess = []
    honest = 0.0
    kind = 0.0
    for i in range(n):
        total = 0
        count = 0
        for j in range(n):
            if mess[j] == mess[i] and j != i:
                total += rice[j]
                count += 1
        guess.append(total / count if count else float(fallback))
        honest += (rice[i] - guess[i]) ** 2
        kind += (rice[i] - (total + rice[i]) / (count + 1)) ** 2
    return np.array(guess), honest / n, kind / n


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, fallback = int(data[at]), int(data[at + 1])
        at += 2
        mess = data[at:at + n].copy()
        rice = data[at + n:at + 2 * n].copy()
        at += 2 * n
        guess, honest, kind = judge_by_others(mess, rice, fallback)
        print(" ".join("%.6f" % x for x in guess))
        print("%.6f %.6f" % (honest, kind))


main()
