## Samasya

**Har song ke liye sabse chhote faders nikalo jo kamzor layers chhodne ke baad uski wish ke sabse paas aayein.**

```text
Input     Output
1         2.000000 2.000000
2 2 2     3.000000 0.000000
4 0       2 1
0 1
0.1 0.5
8 8
3 3
```

Song 1 dono layers use kar sakta hai aur use 2 aur 3 milte hain. Song 2 ka cut 0.5 hai, isliye strength 1 wali layer 2 se neeche hai aur uska fader 0 par rehta hai.

## Samasya samjho

- Cut sabse badi strength ka hissa hai, khud strength nahi.
- Ek hi table ki layers alag songs alag ginti mein rakh sakte hain.
- Layer chhodne se miss badhta hai aur faders chhote hote hain.

> **Note:** Wish ka jo hissa saare rakhe hue u ke right angle par hai, use koi fader nahi pahunch sakta. Wo bach jaata hai, aur ye galti nahi hai.

## Hal tak pahuncho

### Example 1: ek hi kaam karne wale do faders

Table ek row hai, 1 aur 1, aur wish 6 hai. Jin do faders ka sum 6 ho wo sahi hain: (6, 0) ki length 6 hai, aur (3, 3) ki 4.24. Layer ki strength 1.41 hai, u = 1 aur v = (0.71, 0.71). Wish u ki taraf 6 hai, 1.41 se divide karne par 4.24, aur v ki taraf ye (3, 3) deta hai.

**Kyun ye example?** Isme kai sahi jawab hain, aur layer bina dhoondhe sabse chhota chun leti hai.

### Brute force

Har song ke liye nayi undo table banao. 1000 songs par wahi table 1000 baar todi jaati hai.

### Optimal

Layers song par nirbhar nahi hain, isliye table ko ek baar todo. Ek product har wish ka har u ki taraf wala hissa deta hai. Row l ko uski strength se divide karo. Phir true aur false ki ek table, har layer ki ek row aur har song ka ek column, kamzor wale 0 kar deti hai. v ke saath ek aur product saare faders de deta hai.

## Code likho

Input padho, `set_faders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · min(m, n) + (m + n) · min(m, n) · songs) hai aur extra space O((m + n) · songs) hai.

Aam galti: Aisi strength se divide karna jo rounding tak zero hai. Wo layer jaisi dikhti hai aur faders ko 10^15 tak bhej deti hai.

**Table ne jo zor se kiya use undo karo, aur jo mushkil se kiya use chhod do.**
