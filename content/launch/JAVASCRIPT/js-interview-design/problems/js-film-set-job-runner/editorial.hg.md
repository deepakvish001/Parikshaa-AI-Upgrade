## Samasya

**Ginti ke cameras par shots kaise chalayein, retries ke saath, aur har promise ek hi baar settle karein?**

```text
Input       Output
1 5         go:a:1
add a 2 0   -
add b 1 0   go:b:1
fail 0      done:b:1 go:a:2
ok 0        done:a:2
ok 0
```

Ek camera hai, `a` shuru hota hai aur `b` intezaar karta hai. `a` ka failure use `b` ke peeche bhejta hai aur camera khaali karta hai, isliye `b` shuru hota hai. `b` ke done hone par `a` ka doosra attempt chalta hai aur safal hota hai.

## Samasya samjho

- Limit chalte attempts ko ginti hai, shots ko nahi.
- Retry usi shot ka naya attempt hai, isliye `add` ka promise pending rehta hai.
- Throw aur rejection ek hi failure hain.

> **Note:** call ke aas paas `await job()` ya `try` chahiye, warna ek throw runner tod deta hai.

## Hal tak pahuncho

### Example 1: hilta hua pehla take

Ek camera, do tries wala shot `m`, phir shot `n`. `m` chalta hai, `n` intezaar karta hai. `m` fail hota hai: do mein se ek try hui hai, to line `n`, `m` banti hai aur camera `n` ko milta hai. `n` safal hota hai, uska promise resolve hota hai, aur `m` dobara chalta hai. Wo doosri baar fail hota hai, to ab `m` ka promise us doosre error se reject hota hai.

**Kyun ye example?** failure ke baad line ka order hi tay karta hai ki aage kya chalega.

### Brute force

Har command ke baad ab tak ke saare shots scan karke dekho kaun shuru ho sakta hai. 2000 commands par chal jaata hai, par wahi khoj baar baar hoti hai aur retries ka order bigadna aasaan hai.

### Optimal

`busy`, line ke liye ek array, aur head index rakho. `add` naya promise return karta hai aur uske `resolve` aur `reject` shot mein rakhta hai. `fill` tab tak head se shuru karta hai jab tak `busy < limit`. Success ya failure par pehle `busy` ghatao, shot ko sambhalo, aur `fill` sabse aakhir mein call karo.

## Code likho

Ek `JobRunner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `job()` ko `try` ke bina call karna, jisse turant throw karne wala shot camera hamesha ke liye pakad leta hai aur retry bhi nahi hota.

**Jagah khaali karo, settle ya requeue karo, phir bharo.**
