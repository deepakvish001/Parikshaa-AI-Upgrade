import sys


# Wrong: the counts are right, but the letters are printed while walking the word, so they
# come out in the order of their first appearance, not from a to z.
def count_letters(word):
    cnt = [0] * 26
    for ch in word:
        cnt[ord(ch) - ord("a")] += 1
    return cnt


word = sys.stdin.readline().strip()
cnt = count_letters(word)
printed = [False] * 26
for ch in word:
    k = ord(ch) - ord("a")
    if not printed[k]:
        print(ch, cnt[k])
        printed[k] = True
