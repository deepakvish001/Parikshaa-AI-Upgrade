import sys


def main():
    lines = sys.stdin.read().split("\n")
    words = lines[0].split()
    stack_build = [[]]
    for word in words:
        if word == "(":
            child = []
            stack_build[-1].append(child)
            stack_build.append(child)
        elif word == ")":
            stack_build.pop()
        else:
            stack_build[-1].append(int(word))
    outer = stack_build[0][0]
    frames = []
    started = False
    opened = 0
    for k in map(int, lines[2].split()):
        count = 0
        total = 0
        while count < k:
            if not started:
                started = True
                frames.append([outer, 0])
                opened += 1
            if not frames:
                break
            box, at = frames[-1]
            if at == len(box):
                frames.pop()
                continue
            frames[-1][1] = at + 1
            thing = box[at]
            if isinstance(thing, list):
                frames.append([thing, 0])
                opened += 1
            else:
                count += 1
                total += thing
        print(count, total, opened)


main()
