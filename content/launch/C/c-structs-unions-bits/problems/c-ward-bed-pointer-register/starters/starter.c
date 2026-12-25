#include <stdio.h>
#include <string.h>

// TODO: the four types and the functions
typedef struct { int id; char name[12]; int days; } Patient;
typedef struct { int ward; int number; int used; Patient patient; } Bed;
typedef struct { int unused; } Ward;
typedef struct { Ward one; } Hospital;
void initHospital(Hospital *h, int w, int b) {}
Bed *admit(Hospital *h, int id, const char *name, int ward) { return NULL; }
Bed *findBed(Hospital *h, int id) { return NULL; }
int discharge(Hospital *h, int id) { return -1; }
Bed *transfer(Hospital *h, int id, int ward) { return NULL; }
int swapBeds(Hospital *h, int x, int y) { return 0; }
int wardCount(const Hospital *h, int ward) { return 0; }

static Hospital h;

static void show(const Bed *bed) {
    if (bed == NULL) puts("no");
    else printf("%d %d %s %d\n", bed->ward, bed->number, bed->patient.name, bed->patient.days);
}

int main(void) {
    int w, b, q;
    if (scanf("%d %d %d", &w, &b, &q) != 3) return 0;
    initHospital(&h, w, b);
    while (q--) {
        char t, name[12];
        int x, y;
        if (scanf(" %c %d", &t, &x) != 2) return 0;
        if (t == 'A') {
            if (scanf("%11s %d", name, &y) != 2) return 0;
            show(admit(&h, x, name, y));
        } else if (t == 'D') {
            printf("%d\n", discharge(&h, x));
        } else if (t == 'T') {
            if (scanf("%d", &y) != 1) return 0;
            show(transfer(&h, x, y));
        } else if (t == 'S') {
            if (scanf("%d", &y) != 1) return 0;
            printf("%d\n", swapBeds(&h, x, y));
        } else if (t == 'N') {
            Bed *bed = findBed(&h, x);
            if (bed != NULL) bed->patient.days++;
            show(bed);
        } else if (t == 'F') {
            show(findBed(&h, x));
        } else {
            printf("%d\n", wardCount(&h, x));
        }
    }
    return 0;
}
