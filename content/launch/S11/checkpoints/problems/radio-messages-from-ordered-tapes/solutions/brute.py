import sys


def main():
    data = sys.stdin.read().split()
    messages = {""}
    for tape in data[1:]:
        clips = {""} | {tape[i:j] for i in range(len(tape)) for j in range(i + 1, len(tape) + 1)}
        messages = {m + c for m in messages for c in clips}
    print(len(messages) % 1000000007)


main()
