import sys
import heapq


def vote_leaders(n, d, who, dish):
    # Student who[i] now wants dish[i] (0 takes the vote back). Return the leader after each message.
    vote = [0] * (n + 1)
    count = [0] * (d + 1)
    stamp = [0] * (d + 1)
    heap = []
    clock = 0
    answer = []
    for student, wanted in zip(who, dish):
        old = vote[student]
        if old != wanted:
            for x, step in ((old, -1), (wanted, 1)):
                if x:
                    clock += 1
                    count[x] += step
                    if step > 0 or not stamp[x]:
                        stamp[x] = clock
                    if count[x]:
                        heapq.heappush(heap, (-count[x], stamp[x], x))
            vote[student] = wanted
        while heap and (stamp[heap[0][2]] != heap[0][1] or count[heap[0][2]] != -heap[0][0]):
            heapq.heappop(heap)
        answer.append(heap[0][2] if heap else 0)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, q = data[:3]
    who = data[3 : 3 + 2 * q : 2]
    dish = data[4 : 4 + 2 * q : 2]
    print("\n".join(map(str, vote_leaders(n, d, who, dish))))


main()
