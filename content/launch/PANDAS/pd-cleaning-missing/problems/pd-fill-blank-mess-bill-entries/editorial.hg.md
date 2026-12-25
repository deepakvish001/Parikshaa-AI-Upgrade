## Samasya

**Jab kuch box khaali hon aur har column ka apna default ho, to har bill kaise nikaalein?**

```text
Input   Output
1       3 80 0 120
3 40
2 40
- 40
3 -
```

Pehli row poori hai, 2 × 40 = 80. Doosri mein plates nahi, to 0 × 40 = 0. Teesri mein rate nahi, to usual rate se 3 × 40 = 120.

## Samasya samjho

- Khaali `plates` 0 ban jaati hai.
- Khaali `rate` `usual` ban jaata hai, jo har sheet mein alag hota hai.
- Likha hua 0 asli value hai aur waisa hi rehna chahiye.

> **Note:** default warden ka rule hai, doosri rows se andaaza lagane ki cheez nahi.

## Hal tak pahuncho

### Example 1: ek free khana aur ek khaali rate

`usual = 20` aur rows (2, 0) aur (3, blank) lo. Bharne par (2, 0) aur (3, 20) milta hai: sirf blank badla. Bills hain 2 × 0 = 0 aur 3 × 20 = 60.

**Kyun ye example?** isse dikhta hai ki zero rate aur missing rate se alag bill banta hai.

### Brute force

Rows par loop chalao, har box check karo, default chuno aur multiply karo. Ye sahi aur linear hai, par Python mein wahi dohrata hai jo pandas poore column par ek step mein kar deta hai.

### Optimal

`df.fillna` ek dictionary leta hai jisme har column ki apni value hoti hai, to ek line mein dono rules lag jaate hain. Ye naya frame lautata hai aur purana waisa hi rehta hai. Phir dono columns multiply karo. `NaN` wale column mein decimals hote hain, isliye product ko `astype(int)` se badlo aur `tolist` se lautao.

## Code likho

Input padho, `fill_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore frame par `fillna(0)` likhna, jisse anjaan rate free ho jaata hai; ya rate ko column ke average se bharna.

**Har column ka default alag ho sakta hai; sab ek hi `fillna` mein batao.**
