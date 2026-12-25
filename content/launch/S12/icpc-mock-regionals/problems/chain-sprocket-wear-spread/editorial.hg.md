## Samasya

**`lo` se `hi` tak wo sprocket sizes gino jinka nishaan wala daant kam se kam `k` alag links se milta hai.**

```text
Input      Output
12 4 1 8   5
```

Chain me 12 links hain aur 4 alag links chahiye. gcd `g` wala size `12 / g` links se milta hai, to `g` zyada se zyada 3 ho. 1 se 8 me paanch sizes pass hote hain.

## Samasya samjho

- `L` links ki ginti hai, `k` zaroori alag links ki ginti.
- `lo` aur `hi` sabse chhota aur sabse bada sprocket hain, dono shamil.
- Jawab 0 bhi ho sakta hai aur `10^12` jitna bada bhi.

> **Note:** `j` chakkar ke baad daant link `j · t` modulo `L` pakadta hai, isliye sirf `gcd(L, t)` ke multiples aate hain.

## Hal tak pahuncho

### Example 1: 18 links wali chain

`L = 18`, `k = 3`, sizes 1 se 18 lo. Limit 6 hai. Divisors 1, 2, 3, 6, 9, 18 hain. Theek gcd 9 wala size sirf 9 hai, aur gcd 18 wala sirf 18. To 16 sizes acche hain.

**Kyun ye example?** Limit se upar sirf do divisors hain, isliye haath se check karna aasaan hai.

### Brute force

Har size lo, `L` ke saath gcd nikaalo aur `L / gcd ≥ k` dekho. Range me `10^12` sizes ho sakte hain, jo bahut slow hai.

### Optimal

gcd `L` ka divisor hota hai, aur aise divisors kuch hazaar se zyada nahi. `count[d]` = range me `d` ke multiples se shuru karo. Inme wo sizes bhi hain jinka gcd `d` ka bada multiple hai. `L` ke har prime `p` ke liye, `d` ko chhote se bade lete hue, jab `d·p` `L` ko divide kare to `count[d] -= count[d·p]` karo. Ab har count ka matlab theek gcd `d` hai. `d ≤ L / k` wale jodo.

## Code likho

Input padho, `countCogs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chain-sprocket-wear-spread-run]]

Time complexity O(√L + D · P), D divisors and P distinct primes of L hai aur extra space O(D) hai.

Aam galti: har kharab divisor ke multiples alag se ghatana. Do kharab divisors se divide hone wala size do baar hat jaata hai.

**gcd ke hisaab se ginna matlab multiples ginna aur phir ek-ek prime hatana.**
