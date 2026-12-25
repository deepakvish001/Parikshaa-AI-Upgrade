## Samasya

**Aise wazan chuno jinme `d` se zyada fark ho, aur unki boriyon se sabse zyada kamao.**

```text
Input             Output
8 2               20
4 1 6 4 3 7 4 2
```

d = 2 par wazan 1 se 7 ka paisa 1, 2, 3, 12, 0, 6 aur 7 hai. Wazan 1, 4 aur 7 chunne se 20 milte hain.

## Samasya samjho

- Bori apne wazan jitna kamati hai.
- Wazan w ki bori bechne se w - d se w + d tak ke doosre wazan band ho jaate hain.
- Same wazan ki boriyan ek-doosre ko nahi rokti, to chune hue wazan ki saari boriyan becho.

> **Note:** Boriyon ka order bilkul maayne nahi rakhta. Har wazan ka total maayne rakhta hai.

## Hal tak pahuncho

### Example 1: wazan 2, 3, 3, 5 aur d = 1

Wazan 2, 3 aur 5 ka paisa 2, 6 aur 5 hai. 2 tak best 2 hai. 3 tak max(2, 0 + 6) = 6, aur 4 par bhi 6. Wazan 5 par max(6, 3 tak ka best + 5) = 11.

**Kyun ye example?** 3 aur 5 kaafi door hain, par 2 aur 3 nahi, to table ko dono me se chunna padta hai.

### Brute force

Alag wazanon ka har set try karo aur rule jaancho. Hazaron alag wazan hon to sets ki ginti bahut hi badi hoti hai.

### Optimal

Same wazan ka paisa ek cell me jodo. Wazan 1 se upar chalo. Ya to w chhodo aur `best[w-1]` rakho, ya use becho aur `best[w-d-1]` me `money[w]` jodo, jo w ke d tak hone par 0 hai. Jis wazan ki bori nahi uska paisa 0 hai, to gap ke liye alag kaam nahi.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grain-sack-rival-weights-run]]

Time complexity O(n + m), m is the largest weight hai aur extra space O(m) hai.

Aam galti: wazan ko sirf pichhle alag wazan se compare karna, jabki kai pehle wale wazan d ke andar ho sakte hain.

**Pehle barabar values ko jodo, phir poochho ki pichhli choice kitna peeche ho sakti hai.**
