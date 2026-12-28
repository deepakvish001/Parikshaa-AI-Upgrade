## Samasya

**Inks ke pairs ko ek ke baad ek ghumao aur har turn ke baad ki leak energy aur aakhri diagonal batao.**

```text
Input   Output
2       0.000000000
2 1     3.000000000 -1.000000000
1 2     0.000000000
2 1     5.000000000 1.000000000
2 1
1 0
0 5
```

32 hai 50 minus 2 guna 9. Agla turn 2.828 ki entry saaf karta hai aur 16 ghatata hai.

## Samasya samjho

- Energy har leak ko do baar ginti hai, har half mein ek baar.
- Saaf pair galat kram mein ho to wo bhi ghoomta hai: quarter turn.
- Saaf hui entry baad ke turn mein wapas aa sakti hai, par kul milakar energy ghatti hi hai.

> **Note:** Turns eigenvalues ko nahi badalte. Leak khatam hone par wahi diagonal par khade hote hain.

## Hal tak pahuncho

### Example 1: do inks ki table

Rows (2, 2) aur (2, 5). Double angle ka tangent hai 4 by -3, isliye angle lagbhag 63.4 degrees hai. Naya diagonal 6 aur 1 hai, energy 8 se 0 ho jaati hai.

**Kyun ye example?** Yahan chhota angle, -26.6 degrees, bhi entry saaf karta hai par 1 ko 6 se pehle chhodta hai.

### Brute force

Har turn ke liye poori turn table banao aur do poore products multiply karo. 60 inks aur das sweeps par ye billions steps hain.

### Optimal

Angle ke saath pair ka form ek constant plus double angle ki wave hai. Do arguments wala arctangent uski choti deta hai, barabar aur saaf pairs ke liye bhi. Phir do rows aur do columns milao. In rows ki baaki entries sirf ghoomti hain, isliye energy theek saaf hui entry ke square ka do guna ghatti hai.

## Code likho

Input padho, `clean_by_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sweeps · n^4) hai aur extra space O(n^2) hai.

Aam galti: Row q banne se pehle nayi row p likh dena. Tab row q galat row se banti hai.

**Har turn energy ko diagonal par le jaata hai, aur jo wahan pahuncha wo phir leak nahi karta.**
