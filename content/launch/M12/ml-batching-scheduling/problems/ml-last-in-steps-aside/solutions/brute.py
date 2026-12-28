import sys


def play(rows, limit):
    n = len(rows)
    wrote = [0] * n
    state = ["wait"] * n
    finish = [0] * n
    thrown = again = 0
    was_in = [False] * n
    step = 0
    while "wait" in state or "in" in state:
        step += 1
        while True:
            inside = [i for i in range(n) if state[i] == "in"]
            if sum(rows[i][1] + wrote[i] + 1 for i in inside) <= limit:
                break
            state[max(inside)] = "wait"
            thrown += 1
        for i in range(n):
            if state[i] != "wait":
                continue
            inside = [j for j in range(n) if state[j] == "in"]
            total = sum(rows[j][1] + wrote[j] + 1 for j in inside + [i])
            if rows[i][0] >= step or total > limit:
                break
            state[i] = "in"
            if was_in[i]:
                again += rows[i][1] + wrote[i]
            was_in[i] = True
        for i in range(n):
            if state[i] == "in":
                wrote[i] += 1
                if wrote[i] == rows[i][2]:
                    state[i] = "done"
                    finish[i] = step
    return finish, thrown, again


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, limit = data[at], data[at + 1]
        at += 2
        rows = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(n)]
        at += 3 * n
        finish, thrown, again = play(rows, limit)
        print(" ".join(map(str, finish)))
        print(thrown, again)


main()
