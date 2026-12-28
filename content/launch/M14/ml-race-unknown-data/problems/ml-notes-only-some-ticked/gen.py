import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import random


def make_case(seed, kind, marked, rest, words):
    """One case: the marked notes, the notes to judge and their hidden 0/1."""
    r = random.Random(seed * 1009 + kind)
    share = [0.4, r.uniform(0.35, 0.5), r.uniform(0.2, 0.3), r.uniform(0.3, 0.45)][kind]
    sound = [a + b for a in "bdghjklmnprst" for b in "aeiou"]
    names = set()
    while len(names) < words:
        names.add("".join(r.choice(sound) for _ in range(r.choice([2, 2, 3]))))
    names = sorted(names)
    r.shuffle(names)
    # The first third of the words is used by everybody, often; the others belong to a few topics.
    common = words // 3
    pull = [0.8, 0.41, 0.41, 0.39][kind]
    topics = 4
    own = [[w for w in range(common, words) if r.random() < 0.25] or [common] for _ in range(topics)]
    weight = [1.0 / (i + 2) for i in range(common)]

    def note(topic):
        size = r.randint(6, 14) if kind != 3 else r.randint(4, 24)
        return [names[r.choice(own[topic])] if r.random() < pull else names[r.choices(range(common), weight)[0]] for _ in range(size)]

    # Topics 0 and 1 are the wanted kind, topics 2 and 3 are the others.
    known = [note(r.randrange(2)) for _ in range(marked)]
    truth = [1 if r.random() < share else 0 for _ in range(rest)]
    if len(set(truth)) == 1:
        truth[r.randrange(rest)] ^= 1
    return known, [note(r.randrange(2) if y else r.randrange(2, topics)) for y in truth], truth


def lines_of(seed, kind, marked, rest, words):
    known, others, truth = make_case(seed, kind, marked, rest, words)
    return [" ".join(note) for note in known + others], truth


# seed, then parts split by "/": how many cases, kind (or mix), sizes
parts, tickets = [[]], []
for word in A[1:]:
    if word == "/":
        parts.append([])
    else:
        parts[-1].append(word)
for t, kind, *sizes in parts:
    for _ in range(t):
        at = len(tickets)
        tickets.append([A[0] * 100 + at, 1 + at % 3 if kind == "mix" else kind] + sizes)
print(len(tickets))
for ticket in tickets:
    print(*ticket)
    print("\n".join(lines_of(*ticket)[0]))
