#include <stdio.h>
#include <string.h>

/* A letter of either case or a digit counts; spaces and punctuation do not. */
int is_alnum(char ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
}

/* A capital moves down by the same gap as 'A' to 'a'; anything else stays. */
char to_lower(char ch) {
    if (ch >= 'A' && ch <= 'Z') return (char)(ch - 'A' + 'a');
    return ch;
}

/* Two pointers: i from the left, j from the right. A side that stands on a character
   we ignore moves on alone. When both stand on letters or digits, compare them as small
   letters; a mismatch means NO, a match moves both inwards. */
int is_clean_palindrome(const char *line) {
    int i = 0;
    int j = (int)strlen(line) - 1;
    while (i < j) {
        if (!is_alnum(line[i])) {
            i++;
        } else if (!is_alnum(line[j])) {
            j--;
        } else {
            if (to_lower(line[i]) != to_lower(line[j])) return 0;
            i++;
            j--;
        }
    }
    return 1;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t;
    sscanf(line, "%d", &t);
    while (t--) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        printf("%s\n", is_clean_palindrome(line) ? "YES" : "NO");
    }
    return 0;
}
