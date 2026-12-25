#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long n, dx, dy, r, lx, hx, ly, hy;
} Piece;

typedef struct {
    long long n_before;
    Piece before;
    int child;
} Item;

typedef struct {
    int first, count;
    Piece body;
} Node;

static long long least(long long a, long long b) { return a < b ? a : b; }
static long long most(long long a, long long b) { return a > b ? a : b; }

static void turn_by(long long* x, long long* y, long long r) {
    long long a = *x, b = *y;
    if (r == 1) *x = b, *y = -a;
    else if (r == 2) *x = -a, *y = -b;
    else if (r == 3) *x = -b, *y = a;
}

static Piece join_pieces(Piece a, Piece b) {
    long long sx = b.dx, sy = b.dy, ax = b.lx, ay = b.ly, bx = b.hx, by = b.hy;
    turn_by(&sx, &sy, a.r);
    turn_by(&ax, &ay, a.r);
    turn_by(&bx, &by, a.r);
    Piece c;
    c.n = a.n + b.n;
    c.dx = a.dx + sx;
    c.dy = a.dy + sy;
    c.r = (a.r + b.r) % 4;
    c.lx = least(a.lx, a.dx + least(ax, bx));
    c.hx = most(a.hx, a.dx + most(ax, bx));
    c.ly = least(a.ly, a.dy + least(ay, by));
    c.hy = most(a.hy, a.dy + most(ay, by));
    return c;
}

static Piece repeat_piece(Piece body, long long k) {
    Piece c = body;
    if (body.r == 0) {
        long long far_x = (k - 1) * body.dx, far_y = (k - 1) * body.dy;
        c.n = k * body.n;
        c.dx = k * body.dx;
        c.dy = k * body.dy;
        c.lx = least(body.lx, body.lx + far_x);
        c.hx = most(body.hx, body.hx + far_x);
        c.ly = least(body.ly, body.ly + far_y);
        c.hy = most(body.hy, body.hy + far_y);
        return c;
    }
    long long period = body.r == 2 ? 2 : 4;
    Piece whole = {0, 0, 0, 0, 0, 0, 0, 0}, rest = whole;
    for (long long copy = 0; copy < least(k, period); copy++) {
        if (copy == k % period) rest = whole;
        whole = join_pieces(whole, body);
    }
    if (k < period) rest = whole;
    whole.n = k * body.n;
    whole.dx = rest.dx;
    whole.dy = rest.dy;
    whole.r = k * body.r % 4;
    return whole;
}
/* answer receives minX, maxX, minY, maxY and then x, y for every time. */
void crane_program(const char* program, int q, const long long* times, long long* answer) {
    int length = (int)strlen(program);
    Item* open = (Item*)malloc((length + 1) * sizeof(Item));
    Piece* after = (Piece*)malloc((length + 1) * sizeof(Piece));
    Item* pool = (Item*)malloc((length + 1) * sizeof(Item));
    Node* nodes = (Node*)malloc((length + 2) * sizeof(Node));
    int* start = (int*)malloc((length + 2) * sizeof(int));
    long long* times_k = (long long*)malloc((length + 2) * sizeof(long long));
    Piece nothing = {0, 0, 0, 0, 0, 0, 0, 0};
    int size = 0, depth = 0, used = 0, count = 0;
    long long number = 0;
    start[0] = 0;
    for (int at = 0; at <= length; at++) {
        char ch = at < length ? program[at] : 0;
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
            continue;
        }
        if (ch == '(') {
            depth++;
            start[depth] = size;
            times_k[depth] = number;
            number = 0;
            continue;
        }
        int child = -1;
        Piece piece = nothing;
        if (ch == ')' || ch == 0) {
            Node node;
            node.first = used;
            node.count = size - start[depth];
            node.body = size > start[depth] ? after[size - 1] : nothing;
            for (int i = start[depth]; i < size; i++) pool[used++] = open[i];
            size = start[depth];
            nodes[count] = node;
            if (ch == 0) break;
            piece = repeat_piece(node.body, times_k[depth]);
            child = count++;
            depth--;
        } else if (ch == 'F') {
            piece.n = piece.dy = piece.hy = 1;
        } else {
            piece.r = ch == 'R' ? 1 : 3;
        }
        Piece before = size > start[depth] ? after[size - 1] : nothing;
        open[size].before = before;
        open[size].n_before = before.n;
        open[size].child = child;
        after[size] = join_pieces(before, piece);
        size++;
    }
    Piece all = nodes[count].body;
    answer[0] = all.lx;
    answer[1] = all.hx;
    answer[2] = all.ly;
    answer[3] = all.hy;
    for (int k = 0; k < q; k++) {
        long long t = times[k], x = 0, y = 0, h = 0;
        Node node = nodes[count];
        while (t > 0) {
            int low = 0, high = node.count;
            while (low < high) {
                int mid = (low + high) / 2;
                if (pool[node.first + mid].n_before < t) low = mid + 1;
                else high = mid;
            }
            Item item = pool[node.first + low - 1];
            long long sx = item.before.dx, sy = item.before.dy;
            turn_by(&sx, &sy, h);
            x += sx;
            y += sy;
            h = (h + item.before.r) % 4;
            t -= item.before.n;
            if (item.child < 0) {
                sx = 0, sy = 1;
                turn_by(&sx, &sy, h);
                x += sx;
                y += sy;
                break;
            }
            node = nodes[item.child];
            Piece body = node.body;
            long long full = (t - 1) / body.n;
            t -= full * body.n;
            if (body.r == 0) {
                sx = body.dx, sy = body.dy;
                turn_by(&sx, &sy, h);
                x += full * sx;
                y += full * sy;
            } else {
                for (int copy = 0; copy < full % 4; copy++) {
                    sx = body.dx, sy = body.dy;
                    turn_by(&sx, &sy, h);
                    x += sx;
                    y += sy;
                    h = (h + body.r) % 4;
                }
            }
        }
        answer[4 + 2 * k] = x;
        answer[5 + 2 * k] = y;
    }
    free(open);
    free(after);
    free(pool);
    free(nodes);
    free(start);
    free(times_k);
}

int main(void) {
    static char program[100005];
    int q;
    if (scanf("%100000s %d", program, &q) != 2) return 0;
    long long* times = (long long*)malloc(q * sizeof(long long));
    long long* answer = (long long*)calloc(4 + 2 * q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &times[i]);
    crane_program(program, q, times, answer);
    printf("%lld %lld %lld %lld\n", answer[0], answer[1], answer[2], answer[3]);
    for (int i = 0; i < q; i++) printf("%lld %lld\n", answer[4 + 2 * i], answer[5 + 2 * i]);
    free(times);
    free(answer);
    return 0;
}
