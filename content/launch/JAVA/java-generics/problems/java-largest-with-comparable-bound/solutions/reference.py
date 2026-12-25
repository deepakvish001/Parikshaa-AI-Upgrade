import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        kind, k = data[pos], int(data[pos + 1])
        pos += 2
        items = []
        for _ in range(k):
            if kind in ("N", "W"):
                text = data[pos]
                items.append((int(text) if kind == "N" else text, text))
                pos += 1
            else:
                name, runs, balls = data[pos], int(data[pos + 1]), int(data[pos + 2])
                items.append(((runs, -balls), f"{name} {runs} {balls}"))
                pos += 3
        answer = "none"
        if items:
            top = max(key for key, _ in items)
            lower = [item for item in items if item[0] < top]
            if lower:
                want = max(key for key, _ in lower)
                answer = next(text for key, text in lower if key == want)
        print(answer)


main()
