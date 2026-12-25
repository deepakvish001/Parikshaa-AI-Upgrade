import sys


def main():
    data = sys.stdin.read().split()
    k, shelf = int(data[1]), data[2]
    block = "1" * k
    seen = {shelf}
    todo = [shelf]
    for s in todo:
        for i in range(len(s) - k):
            part = s[i:i + k + 1]
            if part == block + "0":
                t = s[:i] + "0" + block + s[i + k + 1:]
            elif part == "0" + block:
                t = s[:i] + block + "0" + s[i + k + 1:]
            else:
                continue
            if t not in seen:
                seen.add(t)
                todo.append(t)
    print(len(seen) % 1000000007)


main()
