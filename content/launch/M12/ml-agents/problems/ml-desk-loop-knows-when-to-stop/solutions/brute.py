import sys


def one(calls, secs, cost, window, S, T, M, R):
    done = used = spent = 0
    while True:
        if done == len(calls):
            return "done", done, used, spent
        if done == S:
            return "steps", done, used, spent
        if used == T:
            return "time", done, used, spent
        if spent + cost[done] > M:
            return "money", done, used, spent
        recent = calls[max(0, done - window + 1):done + 1]
        if recent.count(calls[done]) > R:
            return "same", done, used, spent
        spent += cost[done]
        if used + secs[done] > T:
            return "time", done, T, spent
        used += secs[done]
        done += 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, window = data[at:at + 3]
        at += 3
        calls, secs, cost = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        for _ in range(q):
            print(*one(calls, secs, cost, window, *data[at:at + 4]))
            at += 4


main()
