import sys


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    calls = []
    for _ in range(q):
        op = next(data)
        if op == "add":
            calls.append(int(next(data)))
            if len(calls) > k:
                calls = calls[1:]
        elif op == "at":
            i = int(next(data))
            print(calls[len(calls) - i] if i <= len(calls) else -1)
        elif calls:
            print(calls[0])
            calls = calls[1:]
        else:
            print(-1)


main()
