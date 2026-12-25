## Samasya

**`a` ki powers modulo `m` ke liye wo pehla din batao jiska number lautta hai, aur cycle ki lambai.**

```text
Input     Output
5         0 6
2 9       2 2
2 12      3 1
10 1000   2 1
6 9       0 1
5 1
```

`a = 2`, `m = 12` par board 1, 2, 4, 8, 4 dikhata hai. Din 2 ka number 2 din baad lautta hai, to jawab `2 2` hai.

## Samasya samjho

- `s` wo din hai jahan se cycle shuru hoti hai, `p` uski lambai.
- Kisi number `a` ka order modulo `r`, jab koi common factor na ho, sabse chhota `k ≥ 1` hai jisme `a^k` ka remainder 1 aaye.
- `m = 1` ho to har number 0 hai, to jawab `0 1` hai.

> **Note:** `m` 10^9 tak jaata hai, to board dohrane se pehle lagbhag 10^9 din chal sakta hai. Use chalana bekaar hai.

## Hal tak pahuncho

### Example 1: ek shared prime wala modulus

`a = 6` aur `m = 40 = 8 · 5` lo. Prime 2, 6 me ek baar aur 40 me teen baar hai, to use modulo 8 me 0 banne ke liye 3 din chahiye. Hissa 5, 6 se coprime hai, aur 6 ka remainder modulo 5 me 1 hai, to uska order 1 hai. Jawab `3 1`.

**Kyun ye example?** Isme dono hisse saath dikhte hain, shared prime se tail aur doosre se cycle.

### Brute force

Dekhe hue numbers ki table rakho aur din-ba-din chalo. `m` ke paas wala period ek hi case me lagbhag 10^9 steps le leta hai.

### Optimal

Chinese remainder theorem se `m` ka har prime power alag dekha ja sakta hai. Jis prime `q` ka `q^e`, `m` me aur `q^v`, `a` me hai, uske liye `a^k = 0` modulo `q^e` theek `k ≥ e / v` se hota hai, yani `ceil(e / v)` din. Jo prime `a` ko divide nahi karta, uske liye `a` invertible hai, powers 1 par lautti hain aur din 0 se periodic hain. To `s` sabse badi tail hai aur `p` baaki prime powers ke product `r` me `a` ka order. Euler se `a^phi(r)` 1 hai, to order `phi(r)` ko divide karta hai. `phi(r)` se shuru karo aur har prime se tab tak divide karo jab tak power 1 rahe.

## Code likho

Input padho, `noticeCycle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-notice-board-number-cycl-run]]

Time complexity O(t · √m) hai aur extra space O(1) hai.

Aam galti: poore `m` ke modulo order nikaalna, jiska common factor hone par koi matlab nahi.

**Modulus ko shared hisse (jo mar jaata hai) aur coprime hisse (jo ghoomta hai) me todo.**
