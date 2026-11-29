- **Same syntax** for `break`, `continue` and `do-while` in both languages.
- **`break` leaves only the inner loop**, in both. Here it stops the `j` loop; the `i` loop goes on:

```cpp
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (j == 2) break;   // leaves only the j loop
        cout << i << j << " ";
    }
}
// prints: 11 21 31
```

- **Java has a labeled break.** A label such as `outer:` before a loop, and `break outer;` inside, leaves both loops at once:

```java
outer:
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (i * j == 4) break outer;   // leaves both loops
    }
}
```

Use it rarely: it makes the flow hard to follow. A flag checked by the outer loop is clearer, and later a `return` from a small function is cleanest. C++ has no labeled break.
- **Flags:** C++ uses `bool`, Java uses `boolean`.
