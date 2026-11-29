Udaharan 3 har case ka sum chhaapta hai. Yahan wahi program hai, bas ek line galat jagah par:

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

Udaharan 3 ke input par (cases `1 2 3`, `10 20` aur `5`):

| case | sahi jawab | buggy output |
|---|---|---|
| 1 | 6 | 6 |
| 2 | 30 | 36 |
| 3 | 5 | 41 |

Case 1 sahi hai, isliye ek case wala sample ise kabhi nahi dikhata. Case 2 se purana sum badhta jaata hai: **Wrong answer on test 2**.

Ilaaj seedha hai: **har per-case variable loop ke andar declare karo**, jaise Udaharan 3 `long long sum = 0;` ke saath karta hai. Wo har round me apni shuruaati value ke saath dobara banta hai.

Shuruaati value bhi jaancho: sum ya count 0 se shuru hota hai, maximum case ke pehle number se (Udaharan 2), kyunki saare numbers negative ho sakte hain.
