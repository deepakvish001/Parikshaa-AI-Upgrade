import sys

# Brute force: for each of the 10 vowels, walk the tweet and cut out every copy of that vowel,
# building a new string each time. Ten passes, many copies, but correct.
tweet = sys.stdin.read().split("\n")[0]
removed = 0
for v in "aeiouAEIOU":
    rebuilt = ""
    for c in tweet:
        if c == v:
            removed += 1
        else:
            rebuilt = rebuilt + c
    tweet = rebuilt
print(tweet)
print(removed)
