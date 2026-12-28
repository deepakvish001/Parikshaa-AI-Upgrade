import sys


def find_draft(text, most, k):
    m = len(text)
    for n in range(most, 0, -1):
        for start in range(m - n - 1, -1, -1):
            if text[start:start + n] == text[m - n:]:
                return text[start + n:start + n + k]
    return []


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        p, g, most, k = data[at:at + 4]
        at += 4
        text = data[at:at + p]
        at += p
        missing = data[at:at + g]
        at += g
        calls = kept = drafted = 0
        while missing:
            calls += 1
            draft = find_draft(text, most, k)
            drafted += len(draft)
            for token in draft:
                if not missing or missing[0] != token:
                    break
                text.append(missing.pop(0))
                kept += 1
            if missing:
                text.append(missing.pop(0))
        print(calls, kept, drafted)


main()
