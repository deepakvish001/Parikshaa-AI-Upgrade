import sys

VOWELS = "aeiouAEIOU"


def remove_vowels(tweet):
    # Keep every character that is not a vowel, in order, and count the vowels.
    kept = []
    removed = 0
    for c in tweet:
        if c in VOWELS:
            removed += 1  # viz: drop
        else:
            kept.append(c)  # viz: keep
    return "".join(kept), removed


def main():
    tweet = sys.stdin.read().split("\n")[0]
    short, removed = remove_vowels(tweet)
    sys.stdout.write(short + "\n" + str(removed) + "\n")


main()
