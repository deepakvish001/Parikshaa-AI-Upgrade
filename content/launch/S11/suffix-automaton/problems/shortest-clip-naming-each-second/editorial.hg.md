## Samasya

**Har second ke liye sabse chhoti clip nikalo jisme wo second ho aur jiski string sirf ek baar aati ho.**

```text
Input    Output
radara   3 2 1 2 2 3
```

`radara` me seconds 3, 4, 5 aur 6 par khatam hone wali sabse chhoti ek-baar wali clips `d`, `da`, `ar` aur `ara` hain. Second 1, `d` ko left me khinch kar `rad` leta hai, length 3.

## Samasya samjho

- Telling clip ko lamba karne par bhi wo telling rehti hai.
- Isliye har end second ke liye sirf sabse chhoti telling clip kaam ki hai.
- Overlap karne wali do jagah bhi do jagah ginti hain.

> **Note:** Har second kisi telling clip ka end nahi hota.

## Hal tak pahuncho

### Example 1: beech me ek alag letter

`aabaa` lo. Second 3 par khatam hone wali sabse chhoti telling clip `b` hai. Second 4 par `ba`, aur second 5 par `baa`. Second 1, `b` ko left me khinch kar `aab` leta hai, to jawab 3 hai. Second 3 ka jawab 1 hai.

**Kyun ye example?** Kuch seconds kisi clip ke andar hain, aur baaki ko paas wali clip khinchni padti hai.

### Brute force

Saari clips try karo, 100000 seconds ke liye karib 5 billion, aur har ek ko poori string me dhoondo. Ye bilkul nahi chalega.

### Optimal

Suffix automaton banao. String ek hi baar tab aati hai jab uska state kisi prefix ka state ho aur link tree me uska child na ho. Us state ki saari strings ek hi second `e` par khatam hoti hain, aur sabse chhoti ki length `len[link] + 1` hai. To zyada se zyada `n` intervals milte hain. `i` wali har telling clip me inme se ek hota hai, isliye best clip koi interval hai jise `i` tak badhaya gaya. Jo intervals `i` ko cover karte hain: unhe length ke order me paint karo, aur painted seconds ko union-find se skip karo. Jo `i` ke baad shuru hote hain: right se left chalte hue sabse chhota end rakho. Jo `i` se pehle khatam hote hain: left se right chalte hue sabse bada start rakho.

## Code likho

Input padho, `shortestClips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-clip-naming-each-seco-run]]

Time complexity O(26 · n) hai aur extra space O(26 · n) hai.

Aam galti: sirf cover karne wale intervals use karna. Padosi interval khinch kar chhota ho sakta hai, aur kuch seconds ka koi cover hota hi nahi.

**Jab har lambi string bhi sahi ho, to sirf minimal wali rakho aur phir unhe badhao.**
