import re
import sys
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


BAR = 0.84


def stop(reason):
    print(reason)
    sys.exit(1)


def main():
    rows = open(sys.argv[1], encoding="utf-8").read().split("\n")
    said = open(sys.argv[3], encoding="utf-8", errors="replace").read().split()
    at, truth = 1, []
    for _ in range(int(rows[0])):
        ticket = [int(x) for x in rows[at].split()]
        made, wanted = lines_of(*ticket)
        if rows[at + 1:at + 1 + len(made)] != made:
            stop("The rows of this input were not made from its ticket: it cannot be judged.")
        at += 1 + len(made)
        truth += wanted
    if len(said) != len(truth):
        stop("Expected %d answers in all, got %d." % (len(truth), len(said)))
    if any(word not in ("0", "1") for word in said):
        stop("Every answer must be 0 or 1.")
    both = sum(1 for word, y in zip(said, truth) if word == "1" and y == 1)
    score = 2.0 * both / (said.count("1") + sum(truth))
    if score < BAR:
        stop("Score %.3f is under the bar of %.2f." % (score, BAR))
    print("Score %.3f, the bar is %.2f." % (score, BAR))


main()
