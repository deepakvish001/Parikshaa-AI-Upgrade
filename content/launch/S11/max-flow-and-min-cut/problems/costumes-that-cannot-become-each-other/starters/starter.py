def reach_lists(n, rules):
    after = [[] for _ in range(n + 1)]
    for a, b in rules:
        after[a].append(b)
    result = [[] for _ in range(n + 1)]
    for start in range(1, n + 1):
        seen = {start}
        queue = [start]
        for x in queue:
            for y in after[x]:
                if y not in seen:
                    seen.add(y)
                    queue.append(y)
        result[start] = queue[1:]
    return result


def largest_group(n, rules):
    # rules[i] = (a, b). Return the costumes of a largest group, in increasing order.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
