import sys


def winning_pairs(a, b):
    def census(word):
        link = [-1]
        length = [0]
        go = [{}]
        last = 0
        for ch in word:
            cur = len(length)
            length.append(length[last] + 1)
            link.append(0)
            go.append({})
            p = last
            while p >= 0 and ch not in go[p]:
                go[p][ch] = cur
                p = link[p]
            if p >= 0:
                q = go[p][ch]
                if length[p] + 1 == length[q]:
                    link[cur] = q
                else:
                    clone = len(length)
                    length.append(length[p] + 1)
                    link.append(link[q])
                    go.append(dict(go[q]))
                    while p >= 0 and go[p].get(ch) == q:
                        go[p][ch] = clone
                        p = link[p]
                    link[q] = link[cur] = clone
            last = cur
        grundy = [0] * len(length)
        words = [0] * 28
        for state in sorted(range(len(length)), key=length.__getitem__, reverse=True):
            seen = {grundy[t] for t in go[state].values()}
            g = 0
            while g in seen:
                g += 1
            grundy[state] = g  # viz: state
            if state:
                words[g] += length[state] - length[link[state]]
        return words

    first, second = census(a), census(b)
    return first[0] * (sum(second) - second[0]) + (sum(first) - first[0]) * second[0]


def main():
    a, b = sys.stdin.read().split()
    print(winning_pairs(a, b))


main()
