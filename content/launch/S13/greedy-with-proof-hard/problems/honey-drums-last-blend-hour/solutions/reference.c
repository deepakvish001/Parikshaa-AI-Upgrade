#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A max-heap of places. */
static int heap[200005], heap_size = 0;

static void push(int x) {
    int i = ++heap_size;
    while (i > 1 && heap[i / 2] < x) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i] = x;
}

static int pop(void) {
    int top = heap[1], x = heap[heap_size--], i = 1;
    while (2 * i <= heap_size) {
        int child = 2 * i;
        if (child < heap_size && heap[child + 1] > heap[child]) child++;
        if (heap[child] <= x) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = x;
    return top;
}

/* type[i] is 1 (add) or 2 (take out), hour[i] is the ready hour. Write the q answers to answers. */
void finish_hours(int k, int q, const int* type, const int* hour, int* answers) {
    int top = 0;
    for (int i = 0; i < q; i++)
        if (hour[i] > top) top = hour[i];
    int* digit = (int*)calloc(top + 40, sizeof(int));
    char* listed = (char*)calloc(top + 40, 1);
    for (int i = 0; i < q; i++) {
        int place = hour[i], step = type[i] == 1 ? 1 : -1;
        digit[place] += step;
        while (digit[place] == k || digit[place] == -k) {
            digit[place] = 0;
            place++;
            digit[place] += step;
        }
        if (digit[place] != 0 && !listed[place]) {
            listed[place] = 1;
            push(place);
        }
        while (1) {
            while (digit[heap[1]] == 0) listed[pop()] = 0;
            int high = heap[1];
            if (digit[high] > 1) {
                answers[i] = high + 1;
                break;
            }
            pop();
            while (heap_size > 0 && digit[heap[1]] == 0) listed[pop()] = 0;
            int low = heap_size > 0 ? heap[1] : -1;
            if (low >= 0 && low == high - 1 && digit[low] < 0) {
                /* 1 at place high is k at place low: the top digit goes away */
                digit[high] = 0;
                listed[high] = 0;
                digit[low] += k;
                continue;
            }
            push(high);
            answers[i] = low < 0 || digit[low] < 0 ? high : high + 1;
            break;
        }
    }
    free(digit);
    free(listed);
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    int* type = (int*)malloc(q * sizeof(int));
    int* hour = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &type[i], &hour[i]);
    finish_hours(k, q, type, hour, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(type);
    free(hour);
    free(answers);
    return 0;
}
