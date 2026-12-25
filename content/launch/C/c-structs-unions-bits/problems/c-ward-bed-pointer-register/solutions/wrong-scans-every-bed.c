#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[12];
    int days;
} Patient;

typedef struct {
    int ward;
    int number;
    int used;
    Patient patient;
} Bed;

typedef struct {
    Bed beds[500];
    int count;
} Ward;

typedef struct {
    Ward wards[200];
    int beds;
    Bed *where[100001];
} Hospital;

void initHospital(Hospital *h, int w, int b) {
    h->beds = b;
    for (int i = 0; i < w; i++) {
        h->wards[i].count = 0;
        for (int j = 0; j < b; j++) {
            Bed *bed = &h->wards[i].beds[j];
            bed->ward = i + 1;
            bed->number = j + 1;
            bed->used = 0;
        }
    }
    for (int i = 0; i <= 100000; i++) h->where[i] = NULL;
}

static Bed *freeBed(Hospital *h, int ward) {
    Ward *wd = &h->wards[ward - 1];
    if (wd->count == h->beds) return NULL;
    for (int j = 0; j < h->beds; j++)
        if (!wd->beds[j].used) return &wd->beds[j];
    return NULL;
}

static void place(Hospital *h, Bed *bed, Patient p) {
    bed->patient = p;
    bed->used = 1;
    h->wards[bed->ward - 1].count++;
    h->where[p.id] = bed;
}

static void vacate(Hospital *h, Bed *bed) {
    bed->used = 0;
    h->wards[bed->ward - 1].count--;
    h->where[bed->patient.id] = NULL;
}

Bed *findBed(Hospital *h, int id) {
    for (int i = 0; i < 200; i++)
        for (int j = 0; j < h->beds; j++) {
            Bed *bed = &h->wards[i].beds[j];
            if (bed->used && bed->patient.id == id) return bed;
        }
    return NULL;
}

Bed *admit(Hospital *h, int id, const char *name, int ward) {
    if (findBed(h, id) != NULL) return NULL;
    Bed *bed = freeBed(h, ward);
    if (bed == NULL) return NULL;
    Patient p = {0};
    p.id = id;
    strcpy(p.name, name);
    place(h, bed, p);
    return bed;
}

int discharge(Hospital *h, int id) {
    Bed *bed = findBed(h, id);
    if (bed == NULL) return -1;
    vacate(h, bed);
    return bed->patient.days;
}

Bed *transfer(Hospital *h, int id, int ward) {
    Bed *old = findBed(h, id);
    if (old == NULL) return NULL;
    if (old->ward == ward) return old;
    Bed *bed = freeBed(h, ward);
    if (bed == NULL) return NULL;
    Patient p = old->patient;
    vacate(h, old);
    place(h, bed, p);
    return bed;
}

int swapBeds(Hospital *h, int x, int y) {
    Bed *a = findBed(h, x), *c = findBed(h, y);
    if (a == NULL || c == NULL) return 0;
    Patient t = a->patient;
    a->patient = c->patient;
    c->patient = t;
    h->where[a->patient.id] = a;
    h->where[c->patient.id] = c;
    return 1;
}

int wardCount(const Hospital *h, int ward) {
    return h->wards[ward - 1].count;
}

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
