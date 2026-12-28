import sys


def main():
    lines = [row.split() for row in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        head = lines[at]
        a = [int(x) for x in lines[at + 1][1:]]
        b = [int(x) for x in lines[at + 2][1:]]
        at += 3
        answer = []
        if head[0] == "matmul":
            word = "fits" if a[1] == b[0] else "clash"
            answer = [a[0], b[1]] if a[1] == b[0] else [1, 0]
        elif len(a) != len(b):
            word = "clash"
        else:
            joined = list(range(len(a)))[int(head[1])]
            word = "fits"
            for i in range(len(a)):
                if i != joined and a[i] != b[i]:
                    word = "clash"
                    answer += [i, i]
            if word == "fits":
                for i in range(len(a)):
                    answer.append(a[i] + b[i] if i == joined else a[i])
        print(" ".join([word] + [str(x) for x in answer]))


main()
