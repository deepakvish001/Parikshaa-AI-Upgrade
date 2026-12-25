## Problem

**How do you choose the moment at which each slip is torn?**

```text
Input     Output
3         write ravi
2 ravi    read ravi
3 meena   tear ravi
1 ali     bell
          write meena
          read meena
          bell
          tear meena
          write ali
          tear ali
          bell
```

In the first request the slip is a temporary inside `show(...)`, so it is torn before the bell. In the second it is a named local, so it is torn after the bell, when the function returns.

## Understand The Problem

- `ring()` marks a moment, and the slip has to die before it or after it.
- Exactly one slip is made for each request, so passing it around must not copy it.

> **Note:** a temporary is not destroyed as soon as `show` starts; it stays until the whole statement ends.

## Coming Up With The Solution

### Example 1: a kind 2 request for noor

The statement `show(Slip(name));` first makes the temporary, which prints `write noor`. Then `show` receives it by const reference and prints `read noor`. The statement ends at the semicolon, the temporary dies and prints `tear noor`. Only the next statement rings the bell.

**Why this example?** it shows that the temporary lives through the call, and no longer.

### Brute force

One could write four blocks of `cout` lines and never make a slip. The output matches, but the program says nothing about objects, and every new message has to be typed again.

### Optimal

Kind 1 is a bare temporary `Slip{name};`, which lives only for that line. Kind 2 passes a temporary to `show`. Kind 3 declares a named slip, shows it, then rings; the local dies when the block closes. Kind 4 rings first and then uses a temporary. `show` takes a const reference, so no copy is made.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: giving a name to the slip in kind 2; the torn line then appears after the bell.

**No name means it dies at the semicolon; a name means it dies at the closing brace.**
