import sys


MOD = 1000000007


def two_way_rows(n, words):
    letters = sorted(set("".join(words)))
    kids = [{}]
    ends = [False]
    for word in words:
        at = 0
        for ch in word:
            if ch not in kids[at]:
                kids[at][ch] = len(kids)
                kids.append({})
                ends.append(False)
            at = kids[at][ch]
        ends[at] = True

    start = (1,) + (0,) * (len(kids) - 1)
    number = {start: 0}
    states = [start]
    go = []
    for state in states:
        go.append([])  # viz: state
        for ch in letters:
            fresh = [0] * len(kids)
            for node, ways in enumerate(state):
                if ways and ch in kids[node]:
                    to = kids[node][ch]
                    if ends[to]:
                        fresh[0] = min(2, fresh[0] + ways)
                    if kids[to]:
                        fresh[to] = ways
            if not any(fresh):
                continue
            key = tuple(fresh)
            if key not in number:
                number[key] = len(states)
                states.append(key)
            go[-1].append(number[key])

    rows = [0] * len(states)
    rows[0] = 1
    for _ in range(n):
        after = [0] * len(states)
        for s, have in enumerate(rows):
            if have:
                for t in go[s]:
                    after[t] += have
        rows = [x % MOD for x in after]
    return sum(have for have, state in zip(rows, states) if state[0] == 2) % MOD


def main():
    data = sys.stdin.read().split()
    print(two_way_rows(int(data[0]), data[2:]))


main()
