import sys


def main():
    data = sys.stdin.read().split()
    width = int(data[1])
    lines = []
    for word in data[2:]:
        if lines and len(".".join(lines[-1] + [word])) <= width:
            lines[-1].append(word)
        else:
            lines.append([word])
    for number, line in enumerate(lines, 1):
        if number == len(lines):
            text = ".".join(line)
            while len(text) < width:
                text += "."
        elif len(line) == 1:
            text = line[0]
            right = True
            while len(text) < width:
                text = text + "." if right else "." + text
                right = not right
        else:
            gaps = [1] * (len(line) - 1)
            spare = width - len(".".join(line))
            order = list(range(len(gaps)))
            if number % 2 == 0:
                order.reverse()
            for i in range(spare):
                gaps[order[i % len(gaps)]] += 1
            text = line[0]
            for size, word in zip(gaps, line[1:]):
                text += "." * size + word
        print(text)


main()
