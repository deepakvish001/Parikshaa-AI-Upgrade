import sys


def common_start(words):
    # Return the longest string that every word starts with ("" if none).
    first = words[0]
    keep = len(first)
    for word in words[1:]:
        same = 0
        while same < keep and same < len(word) and word[same] == first[same]:  # viz: match
            same += 1
        keep = same  # viz: keep
    return first[:keep]


def main():
    data = sys.stdin.read().split()
    words = data[1:1 + int(data[0])]
    print(common_start(words) or "NONE")


main()
