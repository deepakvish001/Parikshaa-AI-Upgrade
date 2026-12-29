**Write a queue on a ring of `cap` chairs**, numbered `0` to `cap - 1`; after chair `cap - 1` comes chair `0`. Nobody changes chairs while waiting.

`typedef struct { int *chair; int cap; int head; int count; } Queue;`

`head` is the chair of the first student and `count` is the number waiting. The students sit on `count` chairs in a row around the ring, starting at `head`.

- `void queue_init(Queue *q, int cap)` gets an array of `cap` chairs with `malloc` and makes an empty queue with `head = 0`.
- `int queue_push(Queue *q, int roll)` seats `roll` on the chair after the last student. It returns that chair number, or `-1` if every chair is taken.
- `int queue_push_front(Queue *q, int roll)` puts a sick student **ahead of the first one**: seat them on the chair before `head` and move `head` there. It returns the chair number, or `-1` if full.
- `int queue_pop(Queue *q, int *roll)` serves the first student: store the roll in `*roll`, move `head` one chair on and return `1`. It returns `0` if nobody waits.
- `void queue_free(Queue *q)` frees the array.

On an empty queue `queue_push` uses the chair `head`. `main` is written for you.
