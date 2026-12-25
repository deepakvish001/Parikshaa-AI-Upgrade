import sys


def team_key(theatre, names):
    return (theatre, frozenset(names))


def seen_before(rows):
    count = {}
    answer = []
    for theatre, names in rows:
        key = theatre + " " + "".join(sorted(set(names)))
        answer.append(count.get(key, 0))
        count[key] = answer[-1] + 1
    return answer


def good_key(theatre, names):
    key = team_key(theatre, list(names))
    other = team_key(theatre, names[::-1] + names[:1])
    return (isinstance(key, tuple) and len(key) == 2 and key[0] == theatre
            and isinstance(key[1], frozenset) and key[1] == set(names)
            and key == other and hash(key) == hash(other))


def main():
    lines = sys.stdin.read().split("\n")
    rows = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        rows.append((p[0], p[2:]))
    if not all(good_key(t, names) for t, names in rows[:50]):
        print("bad key")
        return
    keep = [(t, list(names)) for t, names in rows]
    answer = seen_before(rows)
    if rows != keep:
        print("the rows were changed")
        return
    print(*answer)
    print(len({team_key(t, names) for t, names in rows}))


main()
