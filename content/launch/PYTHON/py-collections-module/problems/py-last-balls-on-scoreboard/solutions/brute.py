import sys


def main():
    lines = sys.stdin.read().split("\n")
    k, q = map(int, lines[0].split())
    balls = []
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "B":
            balls.append(int(part[1]))
        elif part[0] == "R":
            balls = []
        else:
            last = [balls[i] for i in range(len(balls)) if i >= len(balls) - k]
            text = " ".join(str(x) for x in last) if last else "-"
            print(str(sum(last)) + ": " + text)


main()
