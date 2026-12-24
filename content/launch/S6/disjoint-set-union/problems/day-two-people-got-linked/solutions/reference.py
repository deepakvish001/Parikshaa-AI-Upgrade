import sys


def first_linked(n, friendships, questions):
    # Return (friendship number, group size) for each question.
    never = len(friendships) + 1
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    when = [never] * (n + 1)
    grown = [0] * (n + 1)
    for number, (a, b) in enumerate(friendships, 1):
        while parent[a] != a:
            a = parent[a]
        while parent[b] != b:
            b = parent[b]
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            parent[b] = a
            size[a] += size[b]
            when[b] = number
            grown[b] = size[a]
        a = parent[a]  # viz: friend
    answers = []
    for a, b in questions:
        time, group = 0, 1
        while a != b:
            if when[a] > when[b]:
                a, b = b, a
            if when[a] == never:
                time, group = -1, 0
                break
            time, group = when[a], grown[a]
            a = parent[a]
        answers.append((time, group))
    return answers


def main():
    data = iter(sys.stdin.read().split())
    n, m, p = int(next(data)), int(next(data)), int(next(data))
    friendships = [(int(next(data)), int(next(data))) for _ in range(m)]
    questions = [(int(next(data)), int(next(data))) for _ in range(p)]
    for time, group in first_linked(n, friendships, questions):
        print(time, group)


main()
