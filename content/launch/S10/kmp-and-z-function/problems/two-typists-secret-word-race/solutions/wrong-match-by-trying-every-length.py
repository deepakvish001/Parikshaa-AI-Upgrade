import sys


def automaton(w):
    # table[i][c]: matched length after letter c, when i letters of w are matched
    n = len(w)
    pi = [0] * n
    table = []
    for i in range(n):
        if i:
            j = pi[i - 1]
            while j and w[i] != w[j]:
                j = pi[j - 1]
            if w[i] == w[j]:
                j += 1
            pi[i] = j
        row = table[pi[i - 1]][:] if i else [0] * 26
        row[ord(w[i]) - 97] = i + 1
        table.append(row)
    return table


def race_winner(a, b, x, y):
    # Return "Meena L", "Raju L" or "Draw".
    da, db = automaton(a), automaton(b)
    keys = [[ord(c) - 97 for c in x], [ord(c) - 97 for c in y]]
    states = [(0, 0, 0)]
    ids = {(0, 0, 0): 2}
    before = [[], [], []]
    left = [0, 0, 0]
    head = 0
    while head < len(states):
        i, j, t = states[head]
        u = head + 2
        for c in keys[t]:
            ni = nj = 0
            tail = a[:i] + chr(97 + c)
            for size in range(1, i + 2):
                if tail.endswith(a[:size]):
                    ni = size
            tail = b[:j] + chr(97 + c)
            for size in range(1, j + 2):
                if tail.endswith(b[:size]):
                    nj = size
            if ni == len(a):
                v = 0
            elif nj == len(b):
                v = 1
            else:
                key = (ni, nj, 1 - t)
                v = ids.get(key)
                if v is None:
                    v = ids[key] = len(states) + 2
                    states.append(key)
                    before.append([])
                    left.append(0)
            before[v].append(u)
            left[u] += 1
        head += 1
    names = ("Nobody", "Meena", "Raju")
    who = [0] * len(before)
    dist = [0] * len(before)
    who[0], who[1] = 1, 2
    queue = [0, 1]
    for v in queue:
        for u in before[v]:
            if who[u]:
                continue
            mover = states[u - 2][2] + 1
            left[u] -= 1
            if who[v] == mover or left[u] == 0:
                who[u] = who[v]
                dist[u] = dist[v] + 1  # viz: solve
                queue.append(u)
    if not who[2]:
        return "Draw"
    return names[who[2]] + " " + str(dist[2])


def main():
    a, b, x, y = sys.stdin.read().split()
    print(race_winner(a, b, x, y))


main()
