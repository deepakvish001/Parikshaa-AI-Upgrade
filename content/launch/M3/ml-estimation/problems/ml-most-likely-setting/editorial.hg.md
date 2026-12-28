## Samasya

**Har diary ke liye wo model setting nikalo jiska log chances ka sum sabse bada hai, aur wo sum bhi.**

```text
Input             Output
2                 0.60000000 -3.36505834
coin 5            0.20000000 -10.43775165
1 0 1 1 0
wait 4
2.0 4.0 6.0 8.0
```

Teen ones aur do zeros ka product p · p · p · (1 - p) · (1 - p) hai. Ye p = 0.6 par sabse bada hai, aur wahan uska log -3.365058 hai.

## Samasya samjho

- Case ka pehla word batata hai ki values kis model par chalti hain.
- L poore product ka natural log hai, isliye usme se kuch chhodna nahi hai.
- Density 1 se badi ho sakti hai, isliye `wait` aur `bell` mein L positive ho sakta hai.

> **Note:** Is tareeke ko maximum likelihood kehte hain.

## Hal tak pahuncho

### Example 1: do shaant ghante

Counts 1 aur 3. L = 4 log λ - 2λ - log 1 - log 6. Iska slope 4/λ - 2 hai, jo λ = 2 par 0 hai. Wahan L = 4 · 0.6931 - 4 - 1.7918 = -3.0192.

**Kyun ye example?** Isme dikhta hai ki λ dhoondhne mein log 6 ka koi kaam nahi, phir bhi wo L ka hissa hai.

### Brute force

Range ko aadha karte hue setting dhoondho aur har step par n logs jodo. Kaam karta hai, par data par 200 baar ghoomta hai.

### Optimal

p mein L ka slope ones/p - zeros/(1 - p) hai, jo mean par 0 hai. Count model bhi mean deta hai; wait model mein n/r - sum(x) = 0, isliye r 1 divided by mean hai. Bell ka centre mean hai, aur v squared doori ka mean. Inhe L mein wapas rakho; sums pehle se maujood hain.

## Code likho

Input padho, `best_setting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Saari coin values barabar hon tab 0 · log 0 nikalna. Wo tukda 0 hai, par NumPy nan deta hai.

**Log lo, slope zero kahan hai dekho, aur setting wapas rakho.**
