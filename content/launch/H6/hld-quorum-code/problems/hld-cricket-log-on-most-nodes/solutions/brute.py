q = int(input())
n, most = [int(x) for x in input().split()]
terms, logs = [], []
for _ in range(n):
    first, *rest = input().split()
    terms.append(int(first))
    logs.append([(int(e.split(":")[0]), e.split(":")[1]) for e in rest])
start = len(logs[0]) + 1
commits = [0] * n
answers = [[] for _ in range(n)]  # the (ok, match) that reached the leader, by follower
over = False
wait = []


def look(f):
    """The leader's next and match for f, from all answers so far."""
    following, best = start, 0
    for ok, match in answers[f]:
        if ok:
            best = max(best, match)
            following = best + 1
        elif following > best + 1:
            following -= 1
    return following, best


for _ in range(q - 1 - n):
    kind, x = input().split()
    if kind in ("ball", "send") and over:
        print("no leader")
    elif kind == "ball":
        logs[0] = logs[0] + [(terms[0], x)]
        print("ball at", len(logs[0]))
    elif kind == "send":
        f = int(x)
        prev = look(f)[0] - 1
        piece = logs[0][prev:prev + most]
        before = ([(0, "")] + logs[0])[prev][0]
        wait.append((0, f, (terms[0], prev, before, piece, commits[0])))
        print(f"to {f}: prev {prev} term {before}, entries {len(piece)}, commit {commits[0]}")
    elif not wait:
        print("no message")
    else:
        place = int(x) % len(wait)
        source, to, body = wait[place]
        if kind != "copy":
            del wait[place]
        if kind == "lose":
            print(f"lost from {source} to {to}")
        elif to == 0:
            if over:
                print("no leader")
                continue
            t, ok, match = body
            if t > terms[0]:
                over = True
                print("leader over")
                continue
            answers[source].append((ok, match))
            has = sorted([len(logs[0])] + [look(f)[1] for f in range(1, n)], reverse=True)
            middle = has[n // 2]
            if ok and middle and logs[0][middle - 1][0] == terms[0]:
                commits[0] = max(commits[0], middle)
            print(f"from {source}: leader commit {commits[0]}")
        else:
            t, prev, before, piece, commit = body
            mine = logs[to]
            answer = None
            if t < terms[to]:
                answer = (terms[to], False, 0)
            else:
                terms[to] = t
                if ([(0, "")] + mine)[prev:prev + 1] == [] or ([(0, "")] + mine)[prev][0] != before:
                    answer = (t, False, 0)
            if answer is None:
                end = prev + len(piece)
                if mine[prev:end] != piece:
                    logs[to] = mine[:prev] + piece
                commits[to] = max(commits[to], min(commit, end))
                answer = (t, True, end)
            wait.append((to, 0, answer))
            print(f"{to}: {'yes' if answer[1] else 'no'} {answer[2]} term {answer[0]}, length {len(logs[to])}, commit {commits[to]}")
for i in range(n):
    print(" ".join([f"log {i} commit {commits[i]}"] + [f"{t}:{b}" for t, b in logs[i]]))
