#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* s_;
static int len_, total_;
static char (*words_)[12];
static int count_;
static char ends_[64], line_[128];
static char** out_;
static int room_;

static int by_word(const void* a, const void* b) {
    return strcmp((const char*)a, (const char*)b);
}

static int known(int i, int j) {
    char piece[12];
    memcpy(piece, s_ + i, j - i);
    piece[j - i] = 0;
    return bsearch(piece, words_, count_, 12, by_word) != NULL;
}

static void cut(int i, int size) {
    if (i == len_) {
        if (total_ == room_) {
            room_ = room_ ? room_ * 2 : 1024;
            out_ = (char**)realloc(out_, room_ * sizeof(char*));
        }
        line_[size] = 0;
        out_[total_] = (char*)malloc(size + 1);
        strcpy(out_[total_++], line_);
        return;
    }
    for (int j = i + 1; j <= len_ && j <= i + 10; j++) {
        if (ends_[j] && known(i, j)) {
            int at = size;
            if (at) line_[at++] = ' ';
            memcpy(line_ + at, s_ + i, j - i);
            cut(j, at + j - i);
        }
    }
}
/* Returns all sentences that s can be cut into, in dictionary order; writes how many. */
char** all_sentences(const char* s, int w, char words[][12], int* how_many) {
    s_ = s;
    len_ = (int)strlen(s);
    words_ = words;
    count_ = w;
    qsort(words, w, 12, by_word);
    ends_[len_] = 1;
    for (int i = len_ - 1; i >= 0; i--)
        for (int j = i + 1; j <= len_ && j <= i + 10; j++)
            if (ends_[j] && known(i, j)) ends_[i] = 1;
    if (ends_[0]) cut(0, 0);
    *how_many = total_;
    return out_;
}

int main(void) {
    static char s[64], words[1005][12];
    int w;
    if (scanf("%62s %d", s, &w) != 2) return 0;
    for (int i = 0; i < w; i++) scanf("%11s", words[i]);
    int how_many;
    char** answer = all_sentences(s, w, words, &how_many);
    printf("%d\n", how_many);
    for (int i = 0; i < how_many; i++) puts(answer[i]);
    return 0;
}
