import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[2:]
    letters = sorted(set("".join(words)))
    prefixes = {w[:i] for w in words for i in range(1, len(w))}
    whole = set(words)
    rows = {(("", 1),): 1}
    for _ in range(n):
        after = {}
        for state, have in rows.items():
            for ch in letters:
                fresh = {}
                for text, ways in state:
                    text += ch
                    if text in whole:
                        fresh[""] = fresh.get("", 0) + ways
                    if text in prefixes:
                        fresh[text] = ways
                if fresh:
                    key = tuple(sorted(fresh.items()))
                    after[key] = after.get(key, 0) + have
        rows = after
    print(sum(have for state, have in rows.items() if dict(state).get("", 0) >= 2) % 1000000007)


main()
