import sys


def walk_steps(w, queries):
    answers = []
    for x, y in queries:
        r1, c1 = divmod(x - 1, w)
        r2, c2 = divmod(y - 1, w)
        c1 = w - c1 if r1 % 2 else c1 + 1  # viz: first
        c2 = w - c2 if r2 % 2 else c2 + 1  # viz: second
        if r1 == r2:
            steps = abs(c1 - c2)
        else:
            steps = abs(r1 - r2) + min(c1 + c2, 2 * (w + 1) - c1 - c2)
        answers.append(steps)  # viz: add
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [(data[i], data[i + 1]) for i in range(2, 2 + 2 * data[1], 2)]
    print("\n".join(map(str, walk_steps(data[0], queries))))


main()
