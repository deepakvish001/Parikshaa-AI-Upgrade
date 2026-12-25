import sys


def count_in_page(q, kind, left, right, p):
    # Return the number of places where p appears in the text of macro q, modulo 1000000007.
    mod = 1000000007
    m = len(p)
    word = [ord(c) - 97 for c in p]
    step = [[0] * 26 for _ in range(m + 1)]
    step[0][word[0]] = 1
    fall = 0
    for state in range(1, m + 1):
        step[state] = step[fall][:]
        if state < m:
            step[state][word[state]] = state + 1
            fall = step[fall][word[state]]
    end = [None] * (q + 1)
    found = [None] * (q + 1)
    for v in range(1, q + 1):
        if kind[v] == "L":
            x = left[v]
            end[v] = [step[s][x] for s in range(m + 1)]
            found[v] = [1 if e == m else 0 for e in end[v]]
        else:
            i, j = left[v], right[v]
            middle = end[i]
            end[v] = [end[j][s] for s in middle]
            later = found[j]
            found[v] = [(c + later[s]) % mod for c, s in zip(found[i], middle)]  # viz: glue
    keep = m - 1
    head = [""] * (q + 1)
    tail = [""] * (q + 1)
    total = [0] * (q + 1)
    for v in range(1, q + 1):
        if kind[v] == "L":
            c = chr(97 + left[v])
            head[v] = tail[v] = c[:keep]
            total[v] = int(c == p)
        else:
            i, j = left[v], right[v]
            head[v] = (head[i] + head[j])[:keep]
            joined = tail[i] + tail[j]
            tail[v] = joined[max(0, len(joined) - keep):]
            total[v] = (total[i] + total[j] + (p in tail[i] + head[j])) % mod
    return total[q]


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    kind = [""] * (q + 1)
    left = [0] * (q + 1)
    right = [0] * (q + 1)
    at = 1
    for v in range(1, q + 1):
        kind[v] = data[at]
        if kind[v] == "L":
            left[v] = ord(data[at + 1]) - 97
            at += 2
        else:
            left[v], right[v] = int(data[at + 1]), int(data[at + 2])
            at += 3
    print(count_in_page(q, kind, left, right, data[at]))


main()
