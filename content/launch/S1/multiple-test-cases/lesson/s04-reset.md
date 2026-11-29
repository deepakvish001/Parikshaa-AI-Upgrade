Example 3 prints the sum of each case. Here is the same program with one line in the wrong place:

```cpp
long long sum = 0;   // WRONG place: made once, before all cases
while (t--) {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        sum += x;
    }
    cout << sum << "\n";
}
```

On the input of Example 3 (cases `1 2 3`, `10 20` and `5`):

| case | right answer | buggy output |
|---|---|---|
| 1 | 6 | 6 |
| 2 | 30 | 36 |
| 3 | 5 | 41 |

Case 1 is right, so a one-case sample never shows it. From case 2 on, the old sum keeps growing: **Wrong answer on test 2**.

The fix is simple: **declare every per-case variable inside the loop**, as Example 3 does with `long long sum = 0;`. It is created again, with its starting value, in every round.

Check the starting value too: a sum or count starts at 0, a maximum at the case's first number (Example 2), since all numbers might be negative.
