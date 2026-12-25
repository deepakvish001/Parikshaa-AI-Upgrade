import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    codes = data[1:1 + m]
    words = data[2 + m:]
    out = []
    for word in words:
        chosen = word
        for code in codes:
            if word.startswith(code) and len(code) < len(chosen):
                chosen = code
        out.append(chosen)
    print(" ".join(out))


main()
