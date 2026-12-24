import sys


def main():
    data = sys.stdin.read().split()
    seen = {}
    for i in range(int(data[0])):
        op, word = data[1 + 2 * i], data[2 + 2 * i]
        if op == "R":
            seen[word] = (seen.get(word, (0, 0))[0] + 1, i)
            print(seen[word][0])
        else:
            match = [p for p in seen if p.startswith(word)]
            match.sort(key=lambda p: seen[p], reverse=True)
            print(" ".join(match[:3]) or "-")


main()
