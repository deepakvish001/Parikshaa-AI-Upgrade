## Samasya

**Uneven roshni wali photo mein har us pixel ko ink maano jo apni window ke mean se saaf gehra ho.**

```text
Input                Output
2                    580.000000 .##.#
1 5 1 5              30.000000 ..
100 40 100 200 140   70.000000 ..
2 2 0 0
10 20
30 40
```

Dono siron ki windows mein sirf do pixels hain, isliye unke means 70 aur 170 hain, aur teen pixels apne mean se 5 se zyada neeche hain.

## Samasya samjho

- Window ek square hai jo border par kat jaati hai, aur sirf asli pixels gine jaate hain.
- `c` kagaz ke chhote noise ko ink banne se rokta hai.
- `r = 0` par koi ink nahi, kyunki pixel khud se neeche nahi hota.

> **Note:** Pen ki lakeer se chhoti window ko lakeer ke andar sirf ink dikhti hai aur wahan kuch nahi milta. Page jitni badi window phir se poori photo ke liye ek hi line hai.

## Hal tak pahuncho

### Example 1: ek window ke liye chaar entries

Photo 1 2 3 aur uske neeche 4 5 6 ke block sums 1 3 6 aur neeche 5 12 21 hain. Dono rows ke columns 1 aur 2 wali window lo. Bada block 21 hai, baayein ka block 5 hai aur upar kuch nahi, isliye sum 16 aur mean 4 hai.

**Kyun ye example?** 2 + 3 + 5 + 6 bhi 16 hai, par chaar entries ka kharch har window ke liye ek hi hai.

### Brute force

Har window dobara jodo. `r = 180` par ek window mein ek lakh se zyada pixels ho sakte hain, aur windows lagbhag do lakh hain: 10 billion se zyada steps.

### Optimal

Photo ko ek baar rows mein neeche ki taraf aur phir columns ki disha mein jodo. Tab har entry apne upar aur baayein ke block ka sum hai. Windows ki limits rows ke liye ek array hain aur columns ke liye ek, isliye table se chaar baar uthane par saare sums ek saath milte hain. Limits ke beech ki lambaiyan guna karne par pixels ki ginti milti hai.

## Code likho

Input padho, `ledger_ink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · W) hai aur extra space O(H · W) hai.

Aam galti: Har jagah $(2r + 1)^2$ se divide karna. Border ke means bahut chhote ho jaate hain aur wahan ki ink gayab ho jaati hai.

**Ek baar jodo, chaar baar uthao, phir window ka size matter nahi karta.**
