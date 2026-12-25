import sys


def dish_days(m, s, queries):
    # queries is a list of (l, r, x). Return a list of answers.
    def upto(d, x):
        menu_days = d - int(d / s)
        return (menu_days + m - x) // m

    answers = []
    for l, r, x in queries:
        high = upto(r, x)  # viz: ask
        low = upto(l - 1, x)
        answers.append(high - low)
    return answers


def main():
    data = sys.stdin.read().split()
    m, s, t = int(data[0]), int(data[1]), int(data[2])
    queries = [(int(data[3 + 3 * i]), int(data[4 + 3 * i]), int(data[5 + 3 * i])) for i in range(t)]
    print("\n".join(map(str, dish_days(m, s, queries))))


main()
