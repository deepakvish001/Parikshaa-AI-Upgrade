import sys


def encode(word):
    # Runs with i and j: j walks to the end of the run that starts at i.
    parts = []
    i = 0
    while i < len(word):
        j = i
        while j < len(word) and word[j] == word[i]:
            j += 1
        run = j - i
        piece = word[i] if run == 1 else word[i] + str(run)
        parts.append(piece)  # viz: run
        i = j
    return "".join(parts)


def decode(code):
    # Read a letter, then all the digits after it as one number; no digits means 1.
    parts = []
    i = 0
    while i < len(code):
        letter = code[i]
        i += 1
        num = 0
        while i < len(code) and "0" <= code[i] <= "9":
            num = num * 10 + (ord(code[i]) - ord("0"))
            i += 1
        if num == 0:
            num = 1
        parts.append(letter * num)  # viz: piece
    return "".join(parts)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        op = data[1 + 2 * k]
        text = data[2 + 2 * k]
        out.append(encode(text) if op == "E" else decode(text))
    sys.stdout.write("\n".join(out) + "\n")


main()
