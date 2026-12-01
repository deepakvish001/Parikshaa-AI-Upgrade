#include <stdio.h>
#include <string.h>

/* Keep the history as a doubly linked list in an array pool:
   name[k], prv[k], nxt[k], -1 = none. cur is the node of the page on the screen. */
#define MAXN 50005
static char name[MAXN][12];
static int prv[MAXN], nxt[MAXN];
static int cur = 0;

/* Open page right after the current one (the forward part is thrown away). Return the page now shown. */
const char *visit_page(const char *page) {
    /* TODO: your code here */
    return "";
}

/* Go back k pages, or as far as possible. Return the page now shown. */
const char *go_back(long long k) {
    /* TODO: your code here */
    return "";
}

/* Go forward k pages, or as far as possible. Return the page now shown. */
const char *go_forward(long long k) {
    /* TODO: your code here */
    return "";
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
