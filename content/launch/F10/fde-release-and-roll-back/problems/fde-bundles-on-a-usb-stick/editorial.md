## Problem

**Judge every bundle on the stick, then find the best chain of good ones from the running version.**

```text
Input
1
{"runs": "5.1.0", "bundles": [{"name": "may", "manifest": "{\"from\": \"5.2.0\", \"to\": \"5.3.0\", \"files\": [{\"path\": \"app.txt\", \"bytes\": 8, \"sha256\": \"47d69a9b130a18f9a9f86abb90f93f211636e707eea71cad9f7cec3971b0e3f6\"}]}", "phone": "96318597857e", "files": {"app.txt": "fares v"}}, {"name": "april", "manifest": "{\"from\": \"5.1.0\", \"to\": \"5.2.0\", \"files\": [{\"path\": \"app.txt\", \"bytes\": 8, \"sha256\": \"0ebb2337b541e1bbb3d13eb582ef42aabf372b897bd6fcd13b0f3b9b9f435bab\"}]}", "phone": "f87c4f2cd486", "files": {"app.txt": "fares v2"}}]}

Output
{"bad": {"may": "changed"}, "install": ["april"], "version": "5.2.0"}
```

`may` is short by one byte, so it is bad. Only `april` is left, and it ends at `5.2.0`.

## Understand The Problem

- The sum on the phone protects the manifest, and the manifest protects the files.
- The order of the checks matters: nothing of an unproved text is read.
- "Extra" matters as much as "missing": such a file came from somewhere else.

> **Note:** Real bundles also carry a signature. A sum on the phone is enough only while you know the voice.

## Coming Up With The Solution

### Example 1: four good bundles

The machines run `1.0.0`. `a` goes to `1.1.0`, `b` to `1.2.0`, `c` from `1.1.0` to `1.3.0`, `d` from `1.2.0` to `1.3.0`. From `1.2.0` the best is `d`, from `1.1.0` it is `c`. From `1.0.0` both `a, c` and `b, d` end at `1.3.0` with two bundles, and `a, c` comes first.

**Why this example?** End and number are equal here, so the names decide.

### Brute force

Write down all chains and sort them. With twelve bundles there can be 64 of them or more, and each bundle doubles the trouble.

### Optimal

Run the five checks in their order for each bundle. Then go through the good ones from the newest starting version to the oldest: a bundle's way is itself plus the best way from its end, which is known already. Keep the better one for each start.

## Writing The Solution

Read the input, call `read_stick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + b²) for s bytes on the stick and b bundles and the extra space is O(b²).

Common mistake: Always taking the largest jump. It may end where no other bundle goes on.

**First ask whether you may trust it, and only then where it leads.**
