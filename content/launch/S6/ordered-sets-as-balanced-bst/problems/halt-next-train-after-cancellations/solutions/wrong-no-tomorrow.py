import sys
from bisect import bisect_left


def next_trains(queries):
    # queries is a list of (word, t). Return the answers of the "ask" requests.
    times = []
    answers = []
    for op, t in queries:
        i = bisect_left(times, t)  # viz: look
        here = i < len(times) and times[i] == t
        if op == "add":
            if not here:
                times.insert(i, t)
        elif op == "cancel":
            if here:
                times.pop(i)
        elif not times:
            answers.append(-1)
        else:
            answers.append(times[i] if i < len(times) else -1)
    return answers


def main():
    data = sys.stdin.read().split()
    queries = [(data[i], int(data[i + 1])) for i in range(1, len(data), 2)]
    for answer in next_trains(queries):
        print(answer)


main()
