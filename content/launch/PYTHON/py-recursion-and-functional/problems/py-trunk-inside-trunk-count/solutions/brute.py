import sys


def main():
    seen = []
    score = deepest = hollow = 0
    for t in sys.stdin.read().split():
        if t == "[":
            seen.append(False)
            deepest = max(deepest, len(seen))
        elif t == "]":
            if not seen.pop():
                hollow += 1
        else:
            score += int(t) * len(seen)
            for i in range(len(seen)):
                seen[i] = True
    print(score, deepest, hollow)


main()
