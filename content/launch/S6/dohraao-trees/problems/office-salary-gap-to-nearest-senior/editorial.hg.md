## Samasya

**Har employee ka kisi bhi boss se sabse chhota salary fark jodo.**

```text
Input               Output
6                   81
50 80 30 52 78 31
1 1 2 3 3
```

Chain 10, 90, 12 me employee 3 ko 90 aur 10 dono se milaya jaata hai, aur 10 chhota fark 2 deta hai.

## Samasya samjho

- Boss employee 1 tak ke path par upar ka koi bhi node hai.
- Doosri branches ke saathi boss nahi hain.
- Sum 32-bit integer se bada ho sakta hai.

> **Note:** Seedha boss hamesha salary me sabse kareeb nahi hota.

## Hal tak pahuncho

### Example 1: fork wali chain

Head 40, uska child 70 aur uske neeche do children 45 aur 68 lo. Child 70 ka gap 30. 45 ke bosses 40 aur 70 hain, to 5. 68 ke liye 40 aur 70, to 2. Sum 37 hai.

**Kyun ye example?** Dono grandchildren alag alag boss ko sabse kareeb chunte hain.

### Brute force

Har employee se head tak chadho aur milaao. 100000 ki ek lambi chain me lagbhag 5 billion comparisons hain.

### Optimal

Depth first walk me current path ki salaries hi bosses hain. Unhe ordered multiset me rakho. Sabse kareeb value apni se chhoti nahi wali pehli, ya us se theek pehle wali hai. Aate waqt daalo aur jaate waqt hatao.

## Code likho

Input padho, `totalGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-salary-gap-to-nearest-s-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: wapas jaate waqt salary hatana bhoolna, jisse doosri branches ghus aati hain.

**Aisa data structure rakho jo current root path se mel khaye.**
