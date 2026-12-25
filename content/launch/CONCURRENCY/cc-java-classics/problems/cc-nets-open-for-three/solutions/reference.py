import sys


def main():
    data = sys.stdin.read().split()
    b = w = done = 0
    waiting = []
    for i, c in enumerate(data[1:], 1):
        if c == "B":
            g = b // 2 + 1
            b += 1
        else:
            w += 1
            g = w
        waiting.append((i, g))
        done = min(b // 2, w)
        go = [(x, y) for x, y in waiting if y <= done]
        waiting = [(x, y) for x, y in waiting if y > done]
        print("in " + " ".join(f"{x}:{y}" for x, y in go) if go else "wait")
    print(f"left {len(waiting)}")


main()
