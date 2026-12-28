import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        feeds = data[at:at + n]
        web, sealed = data[at + n], data[at + n + 1]
        at += n + 2
        uses = data[at:at + q]
        risky = data[at + q]
        at += q + 1
        seen = [int(x) for x in data[at:at + q]]
        at += q
        for call in range(q):
            met = set()
            todo = [i for i in range(n) if uses[call][i] == "1"]
            while todo:
                j = todo.pop()
                if j in met:
                    continue
                met.add(j)
                if sealed[j] == "0":
                    todo += [i for i in range(n) if feeds[i][j] == "1"]
            count = sum(1 for i in met if web[i] == "1")
            bad = risky[call] == "1" and count > 0 and seen[call] < count
            print("stop" if bad else "run", count)


main()
