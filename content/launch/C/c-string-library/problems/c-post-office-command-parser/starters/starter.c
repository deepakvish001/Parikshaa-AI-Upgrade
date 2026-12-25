#include <ctype.h>
#include <stdio.h>
#include <string.h>

struct Command {
    int kind;
    char name[16];
    int pin;
    int number;
};

// Write parse_command here (helper functions are welcome).
int parse_command(char *line, struct Command *cmd) {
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
