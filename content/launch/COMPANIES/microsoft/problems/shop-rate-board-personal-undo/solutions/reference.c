#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int who_[120001], on_[120001], cost_[120001], prev_[120001], link_[120001];
int top_[10001], done_[10001], undone_[10001];
int used = 0;

void set_price(int clerk, int item, int price) {
    int k = ++used;
    who_[k] = clerk;
    on_[k] = item;
    cost_[k] = price;
    prev_[k] = top_[item];
    top_[item] = k;
    link_[k] = done_[clerk];
    done_[clerk] = k;
    undone_[clerk] = 0;
    puts("OK");
}

void remove_item(int clerk, int item) {
    int k = top_[item];
    if (k == 0 || cost_[k] == 0) puts("NO_ITEM");
    else set_price(clerk, item, 0);
}

void undo(int clerk) {
    int k = done_[clerk];
    if (k == 0) puts("NOTHING_TO_UNDO");
    else if (top_[on_[k]] != k) puts("BLOCKED");
    else {
        top_[on_[k]] = prev_[k];
        done_[clerk] = link_[k];
        link_[k] = undone_[clerk];
        undone_[clerk] = k;
        puts("OK");
    }
}

void redo(int clerk) {
    int k = undone_[clerk];
    if (k == 0) puts("NOTHING_TO_REDO");
    else if (top_[on_[k]] != prev_[k]) puts("BLOCKED");
    else {
        top_[on_[k]] = k;
        undone_[clerk] = link_[k];
        link_[k] = done_[clerk];
        done_[clerk] = k;
        puts("OK");
    }
}

void price_of(int item) {
    int k = top_[item];
    if (k == 0 || cost_[k] == 0) puts("NONE");
    else printf("%d\n", cost_[k]);
}

void who_of(int item) {
    int k = top_[item];
    if (k == 0) puts("NONE");
    else printf("%d\n", who_[k]);
}

int main(void) {
    int q, first, item, price;
    char word[16];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        if (scanf("%15s %d", word, &first) != 2) return 0;
        if (strcmp(word, "SET") == 0) {
            if (scanf("%d %d", &item, &price) != 2) return 0;
            set_price(first, item, price);
        } else if (strcmp(word, "REMOVE") == 0) {
            if (scanf("%d", &item) != 1) return 0;
            remove_item(first, item);
        } else if (strcmp(word, "UNDO") == 0) undo(first);
        else if (strcmp(word, "REDO") == 0) redo(first);
        else if (strcmp(word, "PRICE") == 0) price_of(first);
        else who_of(first);  // viz: reply
    }
    return 0;
}
