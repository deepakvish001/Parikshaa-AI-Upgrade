import sys
import heapq


def finish_hours(k, types, hours):
    # types[i] is 1 (add) or 2 (take out), hours[i] is the ready hour. Return the q answers.
    size = max(hours) + 40
    digit = [0] * size       # the sum of k^a in base k, digits from -(k-1) to k-1
    listed = [False] * size  # is this place in the heap?
    heap = []                # places of non-zero digits, highest first (some may be zero by now)
    answers = []
    for i in range(len(types)):
        place = hours[i]
        step = 1 if types[i] == 1 else -1
        digit[place] += step
        while abs(digit[place]) == k:
            digit[place] = 0
            place += 1
            digit[place] += step
        if digit[place] != 0 and not listed[place]:
            listed[place] = True
            heapq.heappush(heap, -place)
        while True:
            while digit[-heap[0]] == 0:
                listed[-heapq.heappop(heap)] = False
            high = -heap[0]
            if digit[high] > 1:
                answer = high + 1
                break
            heapq.heappop(heap)
            while heap and digit[-heap[0]] == 0:
                listed[-heapq.heappop(heap)] = False
            low = -heap[0] if heap else -1
            if low >= 0 and low == high - 1 and digit[low] < 0:
                # 1 at place high is k at place low: the top digit goes away
                digit[high] = 0
                listed[high] = False
                digit[low] += k
                continue
            heapq.heappush(heap, -high)
            answer = high if low < 0 or digit[low] < 0 else high + 1
            break
        answers.append(answer)  # viz: change
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k = data[0]
    print("\n".join(map(str, finish_hours(k, data[2::2], data[3::2]))))


main()
