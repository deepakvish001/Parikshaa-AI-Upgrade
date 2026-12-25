import sys


def lamp_report(dosa, paratha):
    # Return (moves of the lamp, longest run of calls from one counter).
    n, m = len(dosa), len(paratha)
    i = j = moves = run = longest = 0
    last = 0  # 0: none yet, 1: dosa, 2: paratha
    for _ in range(n + m):
        if j == m or (i < n and dosa[i] < paratha[j]):
            counter, token = 1, dosa[i]
            i += 1
        else:
            counter, token = 2, paratha[j]
            j += 1
        if counter == last:
            run += 1
        else:
            moves += 1 if last else 0
            longest = max(longest, run)
            run = 1
        last = counter  # viz: call
    return moves, longest


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    dosa = [int(x) for x in data[2:2 + n]]
    paratha = [int(x) for x in data[2 + n:]]
    print(*lamp_report(dosa, paratha))


main()
