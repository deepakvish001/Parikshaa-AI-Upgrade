import sys


def count_before(n, c, queries):
    # c has the n customer numbers in register order. Return one answer for each (x, y) in queries.
    where = {}
    for line, who in enumerate(c):
        where.setdefault(who, []).append(line)
    known = {}
    answers = []
    for x, y in queries:
        key = x * (n + 1) + y
        total = known.get(key)
        if total is None:
            first = where.get(x, [])
            second = where.get(y, [])
            total = 0
            seen = 0
            for j in second:
                while seen < len(first) and first[seen] < j:
                    seen += 1
                total += seen
            if len(second) < len(first):
                for i in first[seen:]:
                    pass
            known[key] = total
        answers.append(total)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, count_before(n, c, queries))))


from bisect import bisect_left, bisect_right

main()
