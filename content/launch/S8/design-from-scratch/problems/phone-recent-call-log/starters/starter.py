import sys


class CallLog:
    def __init__(self, k):
        pass

    def add(self, number):
        return

    def at(self, i):
        return -1

    def drop(self):
        return -1


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    log = CallLog(k)
    out = []
    for _ in range(q):
        op = next(data)
        if op == "add":
            log.add(int(next(data)))
        elif op == "at":
            out.append(log.at(int(next(data))))
        else:
            out.append(log.drop())
    print(*out, sep="\n")


main()
