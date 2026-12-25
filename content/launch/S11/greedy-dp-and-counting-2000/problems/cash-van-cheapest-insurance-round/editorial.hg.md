## Samasya

**Kam se kam `goal` lakh wale ATMs aur unka order chuno taaki insurance premium sabse chhota ho.**

```text
Input   Output
4 5     13
6 10
3 1
2 4
1 9
```

Pehle 3 lakh wala aur phir 2 lakh wala ATM: 3 + 10 = 13.

## Samasya samjho

- Chuna hua saara paisa minute 0 se van me hai.
- `goal` se zyada le ja sakte ho, par har lakh insured hai.
- Premium paisa guna khatam hone ke minute ka jod hai.

> **Note:** Chunav aur order mile hue lagte hain, par order set se hi nikal aata hai.

## Hal tak pahuncho

### Example 1: do stops

ATMs `(2, 3)` aur `(4, 1)` lo. Pehla phir doosra: `2·3 + 4·4 = 22`. Ulta: `4·1 + 2·4 = 12`. Peeche se banao: slow ATM akela `3·2 = 6`; tez wale ko aage lagane par 6 lakh 1 minute on board rehte hain, to `6 + 6 = 12`.

**Kyun ye example?** Isme same total per stop aur per on-board minute, dono tarah dikhta hai.

### Brute force

Har set aur order try karo. 200 ATMs par bahut zyada hain.

### Optimal

Do padosi badlo: `x` pehle behtar hai jab `a[x]·t[y] > a[y]·t[x]`, yaani per minute zyada paisa pehle. Aage se chalne wali table ko paisa aur clock dono chahiye. Isliye ulta chalo: ATMs sabse bure ratio se sabse achhe tak lo aur har ek ko aage lagao. Uske minute saare on-board paise par lagte hain, to extra cost `t · (m + a)` hai. Har amount ka `cost[m]` rakho aur `m ≥ goal` me sabse chhota jawab do.

## Code likho

Input padho, `cheapestPremium` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cash-van-cheapest-insurance-ro-run]]

Time complexity O(n · S), S is the total money hai aur extra space O(S) hai.

Aam galti: amount ko `goal` par kaat dena. Tab extra paisa free chalta hai.

**Cost ko beeta hua time chahiye ho to peeche se banao aur aane wale ka paisa do.**
