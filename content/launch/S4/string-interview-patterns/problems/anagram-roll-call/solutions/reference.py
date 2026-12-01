import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    wall = data[2:2 + n]
    calls = data[2 + n:2 + n + q]
    # Anagrams have the same sorted copy, so the sorted copy is the key of a word.
    # seen[key] = how many wall words have that key (repeats count every time).
    seen = {}
    answers = []
    for word in wall:
        key = "".join(sorted(word))
        seen[key] = seen.get(key, 0) + 1  # viz: add
    for call in calls:
        key = "".join(sorted(call))
        answers.append(seen.get(key, 0))  # viz: answer
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
