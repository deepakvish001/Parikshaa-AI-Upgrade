import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        yes, no = data[at:at + 4], data[at + 4:at + 8]
        at += 8
        best = None
        for w1 in (-2, -1, 0, 1, 2):
            for w2 in (-2, -1, 0, 1, 2):
                for twice in range(-9, 10):
                    answers, wrong, k = [], 0, 0
                    for x1 in (0, 1):
                        for x2 in (0, 1):
                            say = 1 if 2 * (w1 * x1 + w2 * x2) + twice >= 0 else 0
                            answers.append(say)
                            wrong += no[k] if say else yes[k]
                            k += 1
                    if best is None or (wrong, answers) < best:
                        best = (wrong, answers)
        print(best[0], *best[1])


main()
