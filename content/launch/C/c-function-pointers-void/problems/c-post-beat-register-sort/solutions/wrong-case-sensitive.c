#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Parcel {
    char town[12];
    int priority;
    int id;
};

int cmpText(const char *a, const char *b) {
    if (a) {
        int r = strcmp(a, b);
        return (r > 0) - (r < 0);
    }
    while (*a && tolower((unsigned char)*a) == tolower((unsigned char)*b)) {
        a++;
        b++;
    }
    int x = tolower((unsigned char)*a), y = tolower((unsigned char)*b);
    return (x > y) - (x < y);
}

int cmpBeat(const void *a, const void *b) {
    return cmpText(*(const char *const *)a, *(const char *const *)b);
}

int cmpParcel(const void *a, const void *b) {
    const struct Parcel *x = *(struct Parcel *const *)a;
    const struct Parcel *y = *(struct Parcel *const *)b;
    int c = cmpText(x->town, y->town);
    if (c != 0) return c;
    if (x->priority != y->priority) return (x->priority < y->priority) - (x->priority > y->priority);
    return (x->id > y->id) - (x->id < y->id);
}

int beatOf(const char **beat, int m, const char *town) {
    const char **hit = bsearch(&town, beat, (size_t)m, sizeof beat[0], cmpBeat);
    return hit ? (int)(hit - beat) : -1;
}

int main(void) {
    static struct Parcel parcel[10000];
    static struct Parcel *view[10000];
    static char name[30000][12];
    static const char *beat[30000];
    static int count[30000], firstId[30000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%11s %d", parcel[i].town, &parcel[i].priority);
        parcel[i].id = i + 1;
        view[i] = &parcel[i];
    }
    for (int i = 0; i < m; i++) {
        scanf("%11s", name[i]);
        beat[i] = name[i];
    }
    qsort(view, (size_t)n, sizeof view[0], cmpParcel);
    qsort(beat, (size_t)m, sizeof beat[0], cmpBeat);
    for (int i = 0; i < n; i++) printf("%d%c", view[i]->id, i + 1 < n ? ' ' : '\n');
    for (int i = 0; i < m; i++) printf("%s%c", beat[i], i + 1 < m ? ' ' : '\n');
    for (int i = 0, j = 0; i < n; i++) {
        while (j < m && cmpText(beat[j], view[i]->town) < 0) j++;
        if (j < m && cmpText(beat[j], view[i]->town) == 0) {
            if (count[j] == 0) firstId[j] = view[i]->id;
            count[j]++;
        }
    }
    while (q--) {
        char town[12];
        scanf("%11s", town);
        int k = beatOf(beat, m, town);
        if (k < 0) printf("-1\n");
        else printf("%d %d %d\n", k + 1, count[k], firstId[k]);
    }
    return 0;
}
