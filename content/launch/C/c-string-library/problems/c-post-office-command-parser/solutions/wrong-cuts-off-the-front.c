#include <ctype.h>
#include <stdio.h>
#include <string.h>

struct Command {
    int kind;
    char name[16];
    int pin;
    int number;
};

static char *trim(char *s) {
    while (*s == ' ') s++;
    size_t n = strlen(s);
    while (n > 0 && s[n - 1] == ' ') n--;
    s[n] = '\0';
    return s;
}

static int number(const char *s, int max) {
    if (*s == '\0') return -1;
    int v = 0;
    for (; *s != '\0'; s++) {
        if (!isdigit((unsigned char)*s)) return -1;
        if (v <= max) v = v * 10 + (*s - '0');
    }
    return v >= 1 && v <= max ? v : -1;
}

static int good_name(const char *s) {
    size_t n = strlen(s);
    if (n < 1 || n > 15) return 0;
    for (size_t i = 0; i < n; i++)
        if (!isalpha((unsigned char)s[i]) && s[i] != ' ') return 0;
    return 1;
}

int parse_command(char *line, struct Command *cmd) {
    char *field[4];
    int k = 0;
    static char keep[4][400100];
    for (;;) {
        char *semi = strchr(line, ';');
        if (semi != NULL) *semi = '\0';
        if (k < 4) {
            strcpy(keep[k], line);
            field[k] = trim(keep[k]);
        }
        k++;
        if (semi == NULL) break;
        memmove(line, semi + 1, strlen(semi + 1) + 1);
    }
    int kind, want;
    if (strcmp(field[0], "POST") == 0) kind = 1, want = 4;
    else if (strcmp(field[0], "HOLD") == 0) kind = 2, want = 3;
    else if (strcmp(field[0], "CANCEL") == 0) kind = 3, want = 2;
    else return 1;
    if (k != want) return 2;
    if (kind == 1 && !good_name(field[1])) return 3;
    const char *pin = field[kind == 1 ? 2 : 1];
    if (strlen(pin) != 6 || pin[0] == '0' || number(pin, 999999) < 0) return 4;
    int value = 0;
    if (kind != 3) {
        value = number(field[want - 1], kind == 1 ? 35000 : 30);
        if (value < 0) return 5;
    }
    cmd->kind = kind;
    if (kind == 1) strcpy(cmd->name, field[1]);
    cmd->pin = number(pin, 999999);
    cmd->number = value;
    return 0;
}

static char text[400100];

int main(void) {
    int q;
    if (scanf("%d ", &q) != 1) return 0;
    long long total = 0;
    while (q--) {
        if (!fgets(text, sizeof text, stdin)) break;
        text[strcspn(text, "\r\n")] = '\0';
        size_t n = strlen(text);
        if (n < 2) break;
        text[n - 1] = '\0';
        struct Command cmd;
        memset(&cmd, 0, sizeof cmd);
        int code = parse_command(text + 1, &cmd);
        if (code != 0) {
            printf("ERR %d\n", code);
        } else if (cmd.kind == 1) {
            printf("POST [%.15s] %d %d\n", cmd.name, cmd.pin, cmd.number);
            total += cmd.number;
        } else if (cmd.kind == 2) {
            printf("HOLD %d %d\n", cmd.pin, cmd.number);
        } else if (cmd.kind == 3) {
            printf("CANCEL %d\n", cmd.pin);
        } else {
            printf("no kind\n");
        }
    }
    printf("total %lld\n", total);
    return 0;
}
