Changing a variable by using its own value is so common that there are short forms:

| Short form | Means |
|---|---|
| `x += 5;` | `x = x + 5;` |
| `x -= 4;` | `x = x - 4;` |
| `x *= 2;` | `x = x * 2;` |
| `x /= 3;` | `x = x / 3;` |
| `x %= 4;` | `x = x % 4;` |
| `x++;` | `x = x + 1;` |
| `x--;` | `x = x - 1;` |

Example 4 applies them one after another to `score`: 10 → 15 → 30 → 26 → 27 → 9 → 1.

**`i++` and `++i`.** On a line of its own, both add 1. Inside a bigger expression they differ: `int x = i++;` gives `x` the **old** value and then adds 1, while `int y = ++i;` adds 1 first and gives the **new** value. With `i = 5`, `x` becomes 5 (and `i` becomes 6), but `y` becomes 6. To avoid surprises, use `++` only on its own line.
