import sys


def main():
    data = sys.stdin.read().split()
    calls, out = {}, []
    for i in range(int(data[0])):
        kind, word = data[1 + 2 * i], data[2 + 2 * i]
        if kind == "C":
            calls[word] = calls.get(word, 0) + 1
        else:
            match = [(-c, name) for name, c in calls.items() if name.startswith(word)]
            out.append(min(match)[1] if match else "-")
    print(*out)


main()
