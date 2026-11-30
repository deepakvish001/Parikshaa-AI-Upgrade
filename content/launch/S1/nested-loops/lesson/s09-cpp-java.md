- **Same shape** in both languages: a `for` inside a `for`, with `break` leaving only the inner one.
- **The same name in both loops.** In C++ this compiles, and the inner `i` hides the outer one:

```cpp
for (int i = 1; i <= 2; i++) {
    for (int i = 1; i <= 3; i++) {   // a new i that hides the outer i
        cout << i;
    }
}
// prints: 123123
```

It looks fine here, but inside the inner loop you can no longer reach the outer `i`, so any use of the row number is silently wrong. Always use different names, such as `i` and `j`.

- **In Java the same code does not compile.** Java does not allow an inner variable with the name of an outer variable that is still alive: the error says that `i` is already defined. This is a good thing: the compiler catches the mistake for you.
- **Leaving both loops.** Both languages can use a flag, as in Example 5. Java also has a labeled break (`break outer;`), from the last chapter; C++ does not. The flag works everywhere and is easy to read.
- **Big counts:** C++ uses `long long`, Java uses `long`.
