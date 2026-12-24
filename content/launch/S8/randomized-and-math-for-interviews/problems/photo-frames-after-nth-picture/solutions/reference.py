import sys


def frame_photos(n, k, draws, queries):
    # draws[0] is r_(k+1). queries is a list of (t, f). Return the answers.
    history = [[] for _ in range(k + 1)]
    for f in range(1, k + 1):
        history[f].append(f)
    for i in range(k + 1, n + 1):
        p = draws[i - k - 1] % i + 1  # viz: arrive
        if p <= k:
            history[p].append(i)  # viz: show
    answers = []
    for t, f in queries:
        seen = bisect.bisect_right(history[f], t)
        answers.append(history[f][seen - 1] if seen else 0)
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, q = data[0], data[1], data[2]
    draws = data[3:3 + n - k]
    rest = data[3 + n - k:]
    queries = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, frame_photos(n, k, draws, queries))))


import bisect

main()
