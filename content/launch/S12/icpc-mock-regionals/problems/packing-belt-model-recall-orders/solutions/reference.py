import sys


def serve_belt(q, kind, model):
    belt, head = [], 0
    of = [0]
    cut = [0] * 100001
    live = [0] * 100001
    left = 0
    answer = []
    for k, t in zip(kind, model):
        if k == 1:
            of.append(t)
            belt.append(len(of) - 1)  # viz: put
            live[t] += 1
            left += 1
        elif k == 4:
            left -= live[t]  # viz: recall
            live[t] = 0
            cut[t] = len(of) - 1
        else:
            taken = -1
            while len(belt) > head and taken < 0:
                if k == 2:
                    part = belt[head]
                    head += 1
                else:
                    part = belt.pop()
                if part > cut[of[part]]:
                    taken = part
                    live[of[part]] -= 1
                    left -= 1
            answer.append(taken)  # viz: take
    answer.append(left)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[0]
    print(*serve_belt(q, data[1::2][:q], data[2::2][:q]))


main()
