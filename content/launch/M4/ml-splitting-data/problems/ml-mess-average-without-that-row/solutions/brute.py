import sys


def judge_by_others(mess, rice, fallback):
    n = len(mess)
    guesses, honest, kind = [], 0.0, 0.0
    for i in range(n):
        others = [rice[j] for j in range(n) if j != i and mess[j] == mess[i]]
        guess = sum(others) / len(others) if others else float(fallback)
        everyone = others + [rice[i]]
        guesses.append(guess)
        honest += (rice[i] - guess) ** 2
        kind += (rice[i] - sum(everyone) / len(everyone)) ** 2
    return guesses, honest / n, kind / n


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, fallback = data[at], data[at + 1]
        at += 2
        mess = data[at:at + n]
        rice = data[at + n:at + 2 * n]
        at += 2 * n
        guesses, honest, kind = judge_by_others(mess, rice, fallback)
        print(" ".join("%.6f" % x for x in guesses))
        print("%.6f %.6f" % (honest, kind))


main()
