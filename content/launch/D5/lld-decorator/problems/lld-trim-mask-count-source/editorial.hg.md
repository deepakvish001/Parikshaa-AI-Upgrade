## Samasya

**Texts ke source ko teen naye kaam do, har ek apni class mein.**

```text
Input                  Output
7                      ****5432
put phone 9876543210   -
trim 8                 2:8
mask 4
count
read phone
read home
counts
```

Read counter, mask aur trim se hota hua shelf tak jaata hai. Text wapas aata hai: pehle 8 characters tak kata, phir chaar chhupe, aur ant mein gina gaya.

## Samasya samjho

- Counter wahi ginta hai jo stack mein uski jagah se guzarta hai. Trim ke bahar use chhota text dikhta hai, andar lamba.
- `Masked` unhi characters par kaam karta hai jo use mile; pehle kya kata ye wo nahi jaanta.
- Unknown key bhi ek normal read hai, khaali text ke saath.

> **Note:** Kaam wapas aate waqt hota hai, isliye sabse andar wala wrapper text ko pehle badalta hai.

## Hal tak pahuncho

### Example 1: card ke aakhri digits

Text `55667788` hai. Andar `mask 2` aur bahar `trim 7` ho to `******88` se `******8` banta hai. Dono ulte lagao to `5566778` se `*****78` banta hai.

**Kyun ye example?** Wahi do wrappers do alag jawab dete hain, isliye har ek sirf apna step kare.

### Brute force

Ek hi class jisme limit, bache characters ka number aur ek counter ho. Uska kram pakka hai, aur doosri jagah doosra counter mil hi nahi sakta.

### Optimal

Teen classes jinke andar `Source` hai aur jo khud `Source` hain. Har ek inner source ko ek baar read karti hai aur jawab ko badalti ya naapti hai. Counter ki state object mein rehti hai, isliye har counter alag hai.

```text
                  «interface»
                    Source <-------------------+
                   read(key)                   |
     ^        ^         ^        ^        ^    | inner (1)
     |        |         |        |        |    |
   Shelf   Trimmed   Masked   Counted  Flipped |
     |        |         |      reads()    |    |
     |        |         |      letters()  |    |
     |        +---------+--------+--------+----+
  Shelf and Flipped belong to the program
```

## Code likho

Ek `Counted` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a read, w wrappers hai aur extra space O(1) for a wrapper hai.

Aam galti: Pehle length chahiye thi isliye inner source ko dobara read karna. Text sahi aata hai, par shelf do baar kaam karti hai, aur das wrappers ke saath hazaar baar.

**Bahar se ek sawaal matlab andar bhi ek hi sawaal.**
