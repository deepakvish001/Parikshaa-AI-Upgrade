import sys


def main():
    data = sys.stdin.read().split()
    s, m = data[0], int(data[1])
    pairs = [(int(data[2 + 2 * i]) - 1, int(data[3 + 2 * i]) - 1) for i in range(m)]
    seen = {s}
    todo = [s]
    while todo:
        word = todo.pop()
        for a, b in pairs:
            letters = list(word)
            letters[a], letters[b] = letters[b], letters[a]
            new = "".join(letters)
            if new not in seen:
                seen.add(new)
                todo.append(new)
    print(min(seen))


main()
