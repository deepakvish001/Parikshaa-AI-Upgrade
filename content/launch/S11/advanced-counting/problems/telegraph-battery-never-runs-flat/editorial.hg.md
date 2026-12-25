## Samasya

**Level s se a baar +1 aur b baar −k ke aise kram gino jo kabhi zero se neeche na jaayein.**

```text
Input     Output
0 3 1 2   2
```

Ek send 2 units ka hai, to teen me se do cranks pehle chahiye. Wo slot 3 ya 4 me hoga.

## Samasya samjho

- Aakhri level `e = s + a - k·b` kram par depend nahi karta.
- `e` negative ho to koi kram nahi chalta.
- Level kai baar zero par aa sakta hai.

> **Note:** Subah ka charge bahut se neeche wale points chhupa sakta hai, to seedha ballot formula kaafi nahi.

## Hal tak pahuncho

### Example 1: ek chhota din

s = 1, a = 4, b = 2 aur k = 2 lo. 15 kram hain. Pehle send se pehle 1 crank chahiye aur doosre se pehle 3. Ginne par 7 sahi kram milte hain. Baaki 8 me kahin charge khatam hota hai.

**Kyun ye example?** Isme shuruaat positive hai, to khaali battery wala formula yahan fail hota hai.

### Brute force

Send slots ka har set try karke battery chalao. Paanch lakh slots par ye chal hi nahi sakta.

### Optimal

Aage se padhne par kharab pal 1 se 1 - k par kood sakta hai, yaani kai levels par gir sakta hai. Din ko e se ulta padho. Ab crank level ko ek ghatata hai aur send k badhata hai. Din kharab tabhi hai jab ye padhai -1 tak pahunche. Pehli baar lo, j sends ke baad. Tab L = e + 1 + j(k + 1) slots nikle. Cycle lemma se, in slots ke C(L, j) kramon me (e+1)/L hissa end par pehli baar -1 par aata hai. Baaki slots azaad hain, C(a+b-L, b-j) tareeke. Is sum ko C(a+b, b) se ghatao. L hamesha a + b tak hi hai, aur j ki zyada se zyada b + 1 values hain.

## Code likho

Input padho, `countDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-battery-never-runs-f-run]]

Time complexity O(a + b) hai aur extra space O(a + b) hai.

Aam galti: pehle kharab pal par aage ki taraf se todna, jahan zero ke neeche ka level tay nahi hota.

**Jab ek disha me path lambi chhalang lagaye, to ulta padho jahan girna ek-ek step ka ho.**
