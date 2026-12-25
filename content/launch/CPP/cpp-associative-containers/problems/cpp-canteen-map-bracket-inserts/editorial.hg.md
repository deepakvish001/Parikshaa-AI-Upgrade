## Samasya

**Aisi coupon book kaise rakhein jismein account sirf khareedne se bane?**

```text
Input        Output
5            yes
buy ravi 2   1
use ravi     3
ask ravi     2
buy anu 3    anu 3
ask anu      ravi 1
```

Ravi 2 coupons khareedta hai, to uska account ban jaata hai. Ek use karne par 1 bachta hai, jo `ask` batata hai. Anu ka apna account 3 ke saath banta hai. Book naam ke order mein print hoti hai.

## Samasya samjho

- `-1` matlab account hi nahi hai; `0` matlab account hai par coupon nahi.
- Naye naam ke liye `use` aur `ask` se book ka size nahi badalna chahiye.

> **Note:** zero wala account bhi ant mein print hota hai.

## Hal tak pahuncho

### Example 1: counter par ek anjaan

Book khaali hai. Koi `use neha` karta hai: `find` `end()` deta hai, to jawab `no` hai aur book khaali hi rehti hai. Phir `buy neha 1` uski row banata hai. `use neha` `yes` deta hai aur row mein ab 0 hai. `ask neha` 0 print karta hai, -1 nahi.

**Kyun ye example?** isse dono tarah ka "kuch nahi" dikhta hai: row hi na hona, aur zero wali row.

### Brute force

Pairs ko `vector` mein rakho aur har line par dhoondho. 20000 lines aur utne hi naamon par ye karodon string comparisons ho jaate hain.

### Optimal

`map<string, int>` naamon ko order mein rakhta hai aur ek naam lagbhag 15 steps mein dhoondh leta hai. `buy` mein `book[name] += k` bilkul sahi hai: naam na ho to 0 ke saath banta hai aur phir `k` judta hai. `use` aur `ask` mein `find` chalao. Wo row ka iterator deta hai, ya naam na ho to `end()`, aur map ko kabhi nahi badalta.

## Code likho

Ek `CouponBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(d) hai.

Aam galti: coupon check karne ke liye `if (book[name] == 0)` likhna; ye check hi row bana deta hai.

**Map par brackets padhte hi nahi, likhte bhi hain; sirf dekhna ho to `find`.**
