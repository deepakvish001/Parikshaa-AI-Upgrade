import sys


def main():
    data = sys.stdin.read().split()
    w = int(data[0])
    words = data[1:1 + w]
    stream = data[1 + w]
    seen = ""
    marks = []
    for letter in stream:
        seen = (seen + letter)[-50:]
        hit = "0"
        for word in words:
            if seen.endswith(word):
                hit = "1"
        marks.append(hit)
    print("".join(marks))


main()
