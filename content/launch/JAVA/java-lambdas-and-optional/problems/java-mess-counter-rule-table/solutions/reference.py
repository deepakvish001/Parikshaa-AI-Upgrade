import sys


def main():
    d = sys.stdin.read().split()
    q = int(d[0])
    i = 1
    tokens = {}
    for _ in range(q):
        if d[i] == "eat":
            roll = d[i + 1]
            i += 2
            if roll not in tokens:
                tokens[roll] = len(tokens) + 1
            print(tokens[roll])
        else:
            name, a, b = d[i + 1], int(d[i + 2]), int(d[i + 3])
            i += 4
            results = {"add": a + b, "most": max(a, b), "least": min(a, b), "gap": abs(a - b)}
            print(results[name] if name != "gap" else (a - b if a > b else b - a))
    print("printed", len(tokens))


main()
