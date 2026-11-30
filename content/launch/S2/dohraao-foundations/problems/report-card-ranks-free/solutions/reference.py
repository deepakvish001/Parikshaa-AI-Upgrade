import sys

MAX_MARK = 100


def ranks_of(marks):
    ranks = []  # the answer, filled in the last loop
    # cnt[v]: how many students got exactly v marks.
    cnt = [0] * (MAX_MARK + 2)
    for k in range(len(marks)):
        cnt[marks[k]] += 1  # viz: count
    # more[v]: how many students got more than v marks (a suffix sum of cnt).
    more = [0] * (MAX_MARK + 2)
    for v in range(MAX_MARK - 1, -1, -1):
        more[v] = more[v + 1] + cnt[v + 1]
    # Rank = 1 + the number of students with strictly more marks.
    for k in range(len(marks)):
        ranks.append(1 + more[marks[k]])  # viz: rank
    return ranks


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(" ".join(map(str, ranks_of(marks))) + "\n")


main()
