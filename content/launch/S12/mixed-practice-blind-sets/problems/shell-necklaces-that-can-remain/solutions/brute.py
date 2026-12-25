import sys


def main():
    s = sys.stdin.readline().strip()
    seen = {s}
    todo = [s]
    while todo:
        word = todo.pop()
        for i in range(len(word) - 1):
            if word[i] == word[i + 1]:
                shorter = word[:i] + word[i + 2:]
                if shorter not in seen:
                    seen.add(shorter)
                    todo.append(shorter)
    print(len(seen) % 1000000007)


main()
