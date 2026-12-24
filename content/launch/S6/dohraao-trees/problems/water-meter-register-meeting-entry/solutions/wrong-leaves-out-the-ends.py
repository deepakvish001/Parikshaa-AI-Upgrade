import sys


def meeting_entries(register, questions):
    # register: numbers in adding order; questions: list of (a, b). Return one number per question.
    n = len(register)
    keys = sorted(register)
    when = {x: t for t, x in enumerate(register)}
    table = [[when[x] for x in keys]]
    step = 1
    while 2 * step <= n:
        prev = table[-1]
        table.append([min(prev[i], prev[i + step]) for i in range(n - 2 * step + 1)])
        step *= 2
    answers = []
    for a, b in questions:
        low = bisect.bisect_left(keys, min(a, b))
        high = bisect.bisect_left(keys, max(a, b))
        if high - low > 1:
            low, high = low + 1, high - 1
        level = (high - low + 1).bit_length() - 1
        first = min(table[level][low], table[level][high - (1 << level) + 1])
        answers.append(register[first])  # viz: answer
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    register = [int(x) for x in data[2:n + 2]]
    questions = [(int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])) for k in range(q)]
    print("\n".join(map(str, meeting_entries(register, questions))))


import bisect

main()
