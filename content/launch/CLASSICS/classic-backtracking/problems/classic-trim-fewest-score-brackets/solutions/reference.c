#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* s_;
static int len_, opens_[50], closes_[50], stop_[50];
static char text_[64];
static char** found_;
static int total_, room_;

static void build(int i, int depth, int more_open, int more_close, int size) {
    if (more_open > opens_[i] || more_close > closes_[i] || depth > closes_[i] - more_close) return;
    if (i == len_) {
        if (total_ == room_) {
            room_ = room_ ? room_ * 2 : 1024;
            found_ = (char**)realloc(found_, room_ * sizeof(char*));
        }
        text_[size] = 0;
        found_[total_] = (char*)malloc(size + 1);
        strcpy(found_[total_++], text_);
        return;
    }
    char ch = s_[i];
    if (ch != '(' && ch != ')') {
        text_[size] = ch;
        build(i + 1, depth, more_open, more_close, size + 1);
        return;
    }
    int j = stop_[i], len = j - i;
    int can = ch == '(' ? more_open : more_close;
    for (int gone = 0; gone <= len && gone <= can; gone++) {
        int keep = len - gone;
        for (int k = 0; k < keep; k++) text_[size + k] = ch;
        if (ch == '(') build(j, depth + keep, more_open - gone, more_close, size + keep);
        else if (keep <= depth) build(j, depth - keep, more_open, more_close - gone, size + keep);
    }
}

static int by_text(const void* a, const void* b) {
    return strcmp(*(char* const*)a, *(char* const*)b);
}
/* Returns all different balanced notes with the fewest brackets deleted, sorted; writes how many. */
char** balanced_notes(const char* s, int* how_many) {
    s_ = s;
    len_ = (int)strlen(s);
    total_ = 0;
    int drop_open = 0, drop_close = 0;
    for (int i = 0; i < len_; i++) {
        if (s[i] == '(') drop_open++;
        else if (s[i] == ')') {
            if (drop_open) drop_open--;
            else drop_close++;
        }
    }
    opens_[len_] = closes_[len_] = 0;
    for (int i = len_ - 1; i >= 0; i--) {
        opens_[i] = opens_[i + 1] + (s[i] == '(');
        closes_[i] = closes_[i + 1] + (s[i] == ')');
        stop_[i] = (i + 1 < len_ && s[i + 1] == s[i]) ? stop_[i + 1] : i + 1;
    }
    build(0, 0, drop_open, drop_close, 0);
    qsort(found_, total_, sizeof(char*), by_text);
    int unique = 0;
    for (int i = 0; i < total_; i++)
        if (unique == 0 || strcmp(found_[unique - 1], found_[i]) != 0) found_[unique++] = found_[i];
    *how_many = unique;
    return found_;
}

int main(void) {
    char s[64];
    if (scanf("%60s", s) != 1) return 0;
    int how_many;
    char** answer = balanced_notes(s, &how_many);
    printf("%d\n", how_many);
    for (int i = 0; i < how_many; i++) puts(answer[i]);
    return 0;
}
