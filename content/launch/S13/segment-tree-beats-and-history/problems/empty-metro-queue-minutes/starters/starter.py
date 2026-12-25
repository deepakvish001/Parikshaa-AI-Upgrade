import sys


def empty_minutes(people, minutes, questions):
    # minutes: tuples (l, r, v). questions: tuples (p, s, e). Return the list of answers.
    # TODO: your code here
    return [0] * len(questions)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, w, d, c, h = data[:5]
    rows = data[5 + n:]
    triples = list(zip(rows[0::3], rows[1::3], rows[2::3]))
    minutes = triples[:w] * d
    questions = [(p + j, s, e) for p, s, e in triples[w:w + c] for j in range(h)]
    print("\n".join(map(str, empty_minutes(data[5:5 + n], minutes, questions))))


main()
