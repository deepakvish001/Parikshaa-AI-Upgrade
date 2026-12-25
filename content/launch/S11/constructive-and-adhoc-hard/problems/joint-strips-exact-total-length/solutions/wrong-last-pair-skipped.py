import sys


def joint_strips(n, S):
    # Return heights 1..n in an order whose strips add up to S, or [] if there is none.
    missing = n * (n - 1) // 2 - S
    half = (n - 1) // 2
    if missing < 0 or missing > half * (n - 1 - half):
        return []
    own = [1] * (n + 1)
    own[n] = 0
    w = 1
    while missing > 0:
        d = n - 2 * w
        if d > missing:
            break
        own[w + d] = 0
        own[w] = 2
        missing -= d
        w += 1
    after = [0] * (n + 1)
    chains = []
    for h in range(n, 0, -1):
        if own[h] == 0:
            chains.append((h, h))  # viz: start
        elif own[h] == 1:
            first, last = chains.pop()
            after[last] = h
            chains.append((first, h))  # viz: extend
        else:
            second_first, second_last = chains.pop()
            first, last = chains.pop()
            after[last] = h
            after[h] = second_first
            chains.append((first, second_last))  # viz: join
    row = [chains[0][0]]
    while after[row[-1]]:
        row.append(after[row[-1]])
    return row


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        row = joint_strips(data[1 + 2 * q], data[2 + 2 * q])
        print(" ".join(map(str, row)) if row else "-1")


main()
