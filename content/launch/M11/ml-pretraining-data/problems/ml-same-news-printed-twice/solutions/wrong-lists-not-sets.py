import sys
import re


def dedup_pages(pages, k, p):
    kept, out = [], []
    for i, page in enumerate(pages, start=1):
        words = re.sub(r"[^a-z0-9]+", " ", page.lower()).split()
        shingles = []
        for j in range(max(1, len(words) - k + 1)):
            s = words[j:j + k]
            if s not in shingles:
                shingles.append(s)
        verdict = "keep"
        best = 0
        for number, other_words, other in kept:
            if words == other_words:
                verdict = "exact %d" % number
                break
            same = sum(1 for s in shingles if s in other)
            likeness = same / (len(shingles) + len(other) - same)
            if likeness > best and 100 * same >= p * (len(shingles) + len(other) - same):
                best = likeness
                verdict = "near %d" % number
        if verdict == "keep":
            kept.append((i, words, shingles))
        out.append(verdict)
    return out


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        n, k, p = map(int, data[at].split())
        for v in dedup_pages(data[at + 1:at + 1 + n], k, p):
            print(v)
        at += 1 + n


main()
