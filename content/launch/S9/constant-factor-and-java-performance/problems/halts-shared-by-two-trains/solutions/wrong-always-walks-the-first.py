import sys


def shared_halts(halts, x, y):
    # halts[i] is the list of stations of train i + 1. Return the answers of the questions.
    sets = [set(h) for h in halts]
    done = {}
    answers = []
    for a, b in zip(x, y):
        key = min(a, b) * 100000 + max(a, b)
        if key not in done:
            done[key] = sum(1 for s in halts[a - 1] if s in sets[b - 1])
        answers.append(done[key])  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    at = 2
    halts = []
    for _ in range(m):
        k = data[at]
        halts.append(data[at + 1:at + 1 + k])
        at += k + 1
    print(*shared_halts(halts, data[at::2], data[at + 1::2]), sep="\n")


main()
