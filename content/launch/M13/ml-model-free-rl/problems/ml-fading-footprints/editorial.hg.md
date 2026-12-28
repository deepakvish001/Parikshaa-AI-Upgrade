## Samasya

**Saare moves chalao, har surprise har spot ko uske footprints ki taakat ke hisaab se badle, aur aakhri scores return karo.**

```text
Input       Output
1           2.000000 0.000000 1.500000 2.000000
4 3
0.5 1 0.5
2 1 0
0 2 3
3 4 -1
```

Aakhri surprise 4 spot 3 tak poora, spot 0 tak aadha aur spot 2 tak chauthai pahunchta hai, beech ke har move par aadha.

## Samasya samjho

- Surprise un scores se banta hai jo is move ke badalne se pehle the.
- Doosri visit purane bache hue nishaan mein 1 jodti hai.
- Hunt ke aakhri move se seekhne ke baad nishaan mitaye jaate hain.

> **Note:** Kram se sirf speed badalti hai, nateeja nahi: jis score ko koi nahi padhta use baad mein bhi theek kar sakte hain.

## Hal tak pahuncho

### Example 1: ek spot jo intezaar karta hai

$\alpha = 0.5$ aur $g = 0.5$ lo. Spot 7 ko surprise 2 wale move mein chhoda, phir kahin aur do moves ke surprises 4 aur 8 hain. Uska hissa 0.5 · (2 + 0.5 · 4 + 0.25 · 8) = 3 hai. Jab tak koi wapas nahi aata spot 7 ka kuch nahi chahiye, aur phir ek sum sab de deta hai.

**Kyun ye example?** Wahi bracket har spot ke kaam aata hai; jise baad mein chhoda wo bas usme aage se shuru hota hai.

### Brute force

Har move mein saare spots badlo. 100,000 moves aur 100,000 spots par ye 10 billion steps hain, NumPy ke liye bhi bahut zyada.

### Optimal

`scale` rakho, yaani shuru se ab tak nishaan kitne halke hue, aur `total`, yaani `d * scale` ka sum. Spot apna nishaan `scale` se bhaag dekar rakhta hai, aur wo total jahan tak hisaab ho chuka. Uska bakaya $\alpha$ guna nishaan guna total ki badhat hai. Jo do spots padhe jaate hain unka hisaab karo, aur hunt ke ant par sabka. `scale` chhota ho jaaye to sabka hisaab karke 1 se phir shuru karo, aur `1e-17` se chhote nishaan hatao. Ye itna kam hota hai ki har move ka kharch chhota rehta hai.

## Code likho

Input padho, `hunt_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + S) hai, chhote constant factor ke saath, aur extra space O(S) hai.

Aam galti: `scale` ko chalne dena. Kuch hazaar moves ke baad wo 0 ho jaata hai aur bhaag nahi hota; usse bahut pehle sums apne digits kho dete hain.

**Jab sab ek hi niyam se badalte hain, to kisi ko mat badlo, niyam likh lo.**
