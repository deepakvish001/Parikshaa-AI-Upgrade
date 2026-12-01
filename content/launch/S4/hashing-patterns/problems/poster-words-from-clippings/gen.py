# Args: seed n m maxlen mode. Prints one test: n, the n newspaper words, m, the m headline words.
# Size note: the statement allows n, m up to 10^5 and words up to 10 letters, but 2 * 10^5 words of
# 11 bytes would pass the 900 KB test cap. So the tests with n = m = 10^5 use maxlen <= 3, and the
# tests with words of up to 10 letters keep n + m <= 7 * 10^4.
# Words are lowercase. The vocabulary is small on purpose, so that words repeat.
# Modes:
#   yes     - the headline is a random part of the newspaper, shuffled: the answer is YES
#   random  - both lists drawn from the same vocabulary: usually NO
#   oneshort- like yes, then 1 more copy of a word that is used early in the headline is added
#             near the end: the first short word is that word, at a late position
#   order   - the newspaper has 1 copy each of 2 words p < q (alphabetical), the headline is
#             p ... q q ... p with other available words around: the first short position is the
#             2nd q, while the alphabetically first short word and the first word whose total need
#             is too high are both p
#   absent  - the headline uses a word that is not in the newspaper at all, late
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxlen = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def word():
    return "".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, maxlen)))


vocab = list({word() for _ in range(max(2, min(2000, n // 3 + 2)))})
paper = [rng.choice(vocab) for _ in range(n)]

if mode == "yes":
    head = rng.sample(paper, min(m, n))
elif mode == "oneshort":
    head = rng.sample(paper, min(m - 1, n))
    have = {}
    for w in paper:
        have[w] = have.get(w, 0) + 1
    used = {}
    for w in head:
        used[w] = used.get(w, 0) + 1
    # a word whose every newspaper copy is used: an extra copy of it must fail
    full = [w for w in head if used[w] == have[w]]
    extra = full[0] if full else head[0]
    if not full:
        # use up every copy of head[0] first
        need = have[extra] - used[extra]
        head = head[: max(0, len(head) - need)]
        head += [extra] * need
    pos = rng.randint(max(0, len(head) - 5), len(head))
    head.insert(pos, extra)
    head = head[:m] if len(head) > m else head
elif mode == "order":
    # p and q with p < q, 1 newspaper copy each, many other words fully available.
    p, q = sorted(rng.sample(vocab, 2)) if len(vocab) >= 2 else ("a", "b")
    paper = [w for w in paper if w not in (p, q)] + [p, q]
    rng.shuffle(paper)
    rest = [w for w in paper if w not in (p, q)]
    body = rng.sample(rest, min(len(rest), max(0, m - 4)))
    head = [p] + body[: len(body) // 2] + [q, q] + body[len(body) // 2:] + [p]
elif mode == "absent":
    head = rng.sample(paper, min(m - 1, n))
    stranger = "".join(rng.choice("klmnop") for _ in range(rng.randint(1, maxlen)))
    head.insert(rng.randint(len(head) // 2, len(head)), stranger)
else:
    head = [rng.choice(vocab) for _ in range(m)]
if not head:
    head = [rng.choice(vocab)]
print(len(paper))
print(" ".join(paper))
print(len(head))
print(" ".join(head))
