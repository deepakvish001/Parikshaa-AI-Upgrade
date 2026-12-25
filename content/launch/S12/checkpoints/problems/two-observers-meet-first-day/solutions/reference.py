import sys


def first_meeting(nxt, queries):
    # nxt[0] is not used; offices are 1..n. queries is a list of pairs.
    up = [nxt]
    for j in range(1, 16):
        half = up[-1]
        up.append([half[x] for x in half])
    up.reverse()
    answers = []
    for s, t in queries:
        if s == t:
            answers.append(0)
            continue
        day = 0
        step = 1 << 15
        for table in up:
            a, b = table[s], table[t]
            if a != b:
                s, t = a, b
                day += step  # viz: jump
            step >>= 1
        answers.append(day + 1 if nxt[s] == nxt[t] else -1)  # viz: last
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:n + 2]]
    rest = [int(x) for x in data[n + 2:]]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, first_meeting(nxt, queries))))


main()
