import sys


def main():
    data = sys.stdin.read().split()
    oldScore, newScore = int(data[0]), int(data[1])   # viz: read
    score = oldScore                                   # viz: start
    print("Before:", score)                            # viz: show-old
    score = newScore                                   # viz: update
    print("After:", score)                             # viz: show-new


main()
