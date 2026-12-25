import sys


def sniff_times(queries):
    # queries is a list of (n, s, p, k). Return the list of seconds.
    answers = []
    for n, s, p, k in queries:
        if n == 1:
            answers.append(k - 1)
            continue
        period = 2 * (n - 1)
        offsets = sorted({(r - (s - 1)) % period for r in (p - 1, period - (p - 1))})  # viz: offsets
        rounds, index = divmod(k - 1, len(offsets))
        answers.append(rounds * period + offsets[index])  # viz: jump
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [data[1 + 4 * i:5 + 4 * i] for i in range(data[0])]
    for answer in sniff_times(queries):
        print(answer)


main()
