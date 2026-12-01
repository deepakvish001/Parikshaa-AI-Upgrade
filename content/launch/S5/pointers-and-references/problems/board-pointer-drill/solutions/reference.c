#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ref[k] is the box that variable k points to (-1 = null). vals[b] is the number inside box b.
   Variable names are turned into small numbers with a hash table. */
#define MAXM 20005
#define HSIZE 65536

static char names[MAXM][12];
static int ref[MAXM];
static int nnames = 0;
static int table[HSIZE];
static long long vals[MAXM];
static int nvals = 0;

int var_id(const char *s) {
    unsigned h = 0;
    for (const char *c = s; *c; c++) h = h * 131u + (unsigned char)*c;
    h &= HSIZE - 1;
    while (table[h] != -1) {
        if (strcmp(names[table[h]], s) == 0) return table[h];
        h = (h + 1) & (HSIZE - 1);
    }
    strcpy(names[nnames], s);
    ref[nnames] = -1; /* a new name starts as null */
    table[h] = nnames;
    return nnames++;
}

/* Run one line of the script; print its output, if any. */
void run_line(const char *line) {
    char a[16], b[16], c[16], d[24];
    int k = sscanf(line, "%15s %15s %15s %23s", a, b, c, d);
    if (strcmp(a, "print") == 0) {
        int box = ref[var_id(b)];
        if (box == -1) printf("null\n");
        else printf("%lld\n", vals[box]);
    } else if (strcmp(a, "same") == 0) {
        /* Same box? Compare the arrows (box ids), never the numbers inside. */
        printf(ref[var_id(b)] == ref[var_id(c)] ? "YES\n" : "NO\n");
    } else {
        size_t len = strlen(a);
        if (len > 4 && strcmp(a + len - 4, ".val") == 0) {
            /* Change the box: every name that points to it sees the new number. */
            a[len - 4] = '\0';
            vals[ref[var_id(a)]] = atoll(c);
        } else if (k == 4 && strcmp(c, "new") == 0) {
            /* A brand-new box; only this one name moves to it. */
            vals[nvals] = atoll(d);
            ref[var_id(a)] = nvals++;
        } else if (strcmp(c, "null") == 0) {
            ref[var_id(a)] = -1;
        } else {
            /* Copy the arrow, not the box. */
            ref[var_id(a)] = ref[var_id(c)];
        }
    }
}

int main(void) {
    static char line[128];
    int m;
    memset(table, -1, sizeof(table));
    if (!fgets(line, sizeof(line), stdin)) return 0;
    m = atoi(line);
    for (int i = 0; i < m; i++) {
        if (!fgets(line, sizeof(line), stdin)) break;
        run_line(line);
    }
    return 0;
}
