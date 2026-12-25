## Samasya

**Sorted stock ka ek hissa aise kaise dein ki wo kabhi purana na pade?**

```text
Input        Output
6            10 5
add 10 5     9 2
watch 8      2
peek 1
add 9 2
peek 1
discard 10
```

Watch day 8 se shuru hai. Pehle sirf day 10 hai. Jab day 9 aata hai to wo watch ki range ke andar hai, isliye wahi rakha hua map ab day 9 se shuru hota hai. Day 10 se pehle ka discard sirf day 9 hatata hai.

## Samasya samjho

- `discard(today)` mein `today` wala stock bacha rehta hai.
- Watch days ki ek range hai, banate waqt maujood entries ki list nahi.

> **Note:** koi watch abhi khaali aur baad mein bhari ho sakti hai.

## Hal tak pahuncho

### Example 1: watch ke baad aaya stock

Store mein day 20 ki 6 units hain. Day 15 se watch `20 6` dekhti hai. Phir day 16 ki 1 unit aati hai: wahi watch `16 1` dekhti hai. `discard(17)` wo 1 unit phenkta hai aur watch phir `20 6` dekhti hai.

**Kyun ye example?** rakha hua map do baar badla jabki `from` ek hi baar call hua.

### Brute force

Watch ka day rakho aur har `peek` par saara stock khojo, aur har `discard` par har day. Ye `900` million steps tak jaata hai.

### Optimal

`TreeMap` view de sakta hai. `tailMap(day)` `day` se aage ki saari keys par ek khidki hai; uska apna data nahi, isliye jaldi banti hai aur hamesha current rehti hai. `headMap(today)` `today` se neeche ki keys par khidki hai: uski values jodo, phir `clear()` karo, jisse wo asli map se hat jaati hain. Har entry ek hi baar hatti hai, isliye saare discards milkar saste rehte hain. Units `merge` se ek `long` mein judti hain.

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n + q) hai.

Aam galti: `new TreeMap<>(stock.tailMap(day))` return karna, jo stock ko usi waqt par jama deta hai.

**View ek khidki hai, photo nahi.**
