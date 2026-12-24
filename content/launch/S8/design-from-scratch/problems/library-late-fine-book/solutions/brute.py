import sys


def main():
    data = iter(sys.stdin.read().split())
    pairs = []
    for _ in range(int(next(data))):
        op, code = next(data), int(next(data))
        fine = int(next(data)) if op == "put" else None
        old = -1
        at = -1
        for i in range(len(pairs)):
            if pairs[i][0] == code:
                at, old = i, pairs[i][1]
                break
        if op == "put":
            if at < 0:
                pairs.append([code, fine])
            else:
                pairs[at][1] = fine
        elif op == "remove" and at >= 0:
            pairs.pop(at)
        print(old)


main()
