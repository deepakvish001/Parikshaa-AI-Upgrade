import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, room, k, kind = A[1], A[2], A[3], A[4]
letters = "abc"[:k]
HARD = {
    "hard1": ["aabb", "ababa", "abbabaaa", "bb", "aa", "babababab", "aba", "abbbbab"],
    "hard2": ["abbaa", "bbaaab", "aaabbaaa", "bbabb", "aabba", "baabbaaabb", "b"],
    "hard3": ["a", "abbaac", "aaaabacbc", "bbab", "ba", "babb", "cbaaaaaaab", "aacb"],
    "hard4": ["aabaaba", "abaabaa", "aaa", "baabaabaabaab", "abaaaaaba", "b"],
    "hard5": ["abb", "bbbbbbbbb", "aa", "bbbbbbbb", "bab", "aaa", "bbabbbbb", "bbba"],
    "runs": ["a" * i for i in (1, 2, 3, 4, 5, 6, 7, 8)],
    "gaps": ["a" * 19, "a" * 21],
    "short": ["a", "b", "c", "ab", "bc", "ca", "aa", "bb", "cc", "abc", "cab", "bca", "ba", "cb", "ac"],
    "plain": ["a", "b", "c"],
    "code": ["ab", "aab", "aaab", "aaaab", "bab", "bbab", "bbb", "c"],
}


def word(limit):
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, max(1, min(limit, room)))))


if kind in HARD:
    words = HARD[kind][:]
else:
    n = rng.randint(max(1, n - 4), n) if n <= 10 else n
    words = []
    longest = {"tiny": 2, "mid": 4, "long": 9, "chain": 3, "tail": 3}[kind]
    for _ in range(40):
        if kind == "chain" and words and rng.random() < 0.7:
            w = rng.choice(words) + word(2)
        elif kind == "tail" and words and rng.random() < 0.7:
            w = word(2) + rng.choice(words)
        else:
            w = word(longest)
        if w not in words and len(w) <= room:
            words.append(w)
            room -= len(w)
        if room <= 0:
            break
rng.shuffle(words)
print(n, len(words))
for w in words:
    print(w)
