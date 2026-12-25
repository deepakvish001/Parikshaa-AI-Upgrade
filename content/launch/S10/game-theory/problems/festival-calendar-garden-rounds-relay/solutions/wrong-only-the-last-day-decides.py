import sys


def relay_winners(n, u, v, s, l, r):
    # paths u[i] -> v[i]; s: start bed of each day; questions (l[j], r[j]).
    # Return a string with '1' or '0' for each question.
    out = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        out[a].append(b)
    code = [0] * (n + 1)
    for bed in range(n, 0, -1):
        both = 3
        for x in out[bed]:
            both &= code[x]
        code[bed] = 3 ^ both if out[bed] else 2  # viz: bed
    d = len(s)
    day = [code[x] for x in s]
    flips = [0] * (d + 1)
    for i in range(d):
        flips[i + 1] = flips[i] + (day[i] == 1)
    stop = [d] * (d + 1)
    for i in range(d - 1, -1, -1):
        stop[i] = i if day[i] == 0 or day[i] == 3 else stop[i + 1]
    answer = []
    for a, b in zip(l, r):
        first = a - 1
        p = stop[first]
        value = 0
        p = b
        if p < first:
            value = day[p] & 1
        else:
            p = b
        answer.append("1" if (value + flips[p] - flips[first]) % 2 else "0")
    return "".join(answer)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, d, q = data[:4]
    e = 4 + 2 * m
    u, v = data[4:e:2], data[5:e:2]
    s = data[e:e + d]
    rest = data[e + d:]
    print(relay_winners(n, u, v, s, rest[0::2], rest[1::2]))


main()
