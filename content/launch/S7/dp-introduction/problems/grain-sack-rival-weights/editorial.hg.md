## Samasya

**Aise wazan chuno jinme 1 ka fark na ho, aur unki boriyon se sabse zyada kamao.**

```text
Input             Output
8                 16
3 2 4 3 2 3 6 1
```

Wazan 1 se 6 ka paisa 1, 4, 9, 4, 0 aur 6 hai. Wazan 1, 3 aur 6 chunne se 16 milte hain.

## Samasya samjho

- Bori apne wazan jitna kamati hai.
- Wazan w ki ek bori bechne se sirf w - 1 aur w + 1 band hote hain.
- Isliye chune hue wazan ki saari boriyan bechna free hai.

> **Note:** Boriyon ka order bilkul maayne nahi rakhta. Har wazan ka total maayne rakhta hai.

## Hal tak pahuncho

### Example 1: wazan 1, 2, 2, 3

Har wazan ka paisa 1, 4 aur 3 hai. Wazan 1 ke baad best 1, wazan 2 ke baad 4, aur wazan 3 ke baad max(4, 1 + 3) = 4.

**Kyun ye example?** 2 wazan ki do boriyan, 1 aur 3 wazan ki boriyon ke jod ke barabar hain.

### Brute force

Alag wazanon ka har set try karo aur rule jaancho. Hazaron alag wazan hon to sets ki ginti bahut hi badi hoti hai.

### Optimal

Same wazan ka paisa ek cell me jodo. Ab ye cells ki line hai jahan padosi cells saath nahi le sakte. Wazan 1 se upar chalo aur `max(best[w-1], best[w-2] + money[w])` rakho. Jis wazan ki bori nahi uska paisa 0 hai, jo door wale groups ko sahi alag karta hai.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grain-sack-rival-weights-run]]

Time complexity O(n + m), m is the largest weight hai aur extra space O(m) hai.

Aam galti: sorted list ke agle wazan ko padosi maanna, chahe wo door ho.

**Pehle barabar values ko jodo, aur nayi problem aksar purani ban jaati hai.**
