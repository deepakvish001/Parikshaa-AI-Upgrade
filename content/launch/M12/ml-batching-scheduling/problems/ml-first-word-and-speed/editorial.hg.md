## Samasya

**Tokens ke mile-jule log se har request ka first wait aur mean gap, aur server ki speed nikalo.**

```text
Input                 Output
1                     50.000000 40.000000
2 5                   60.000000 60.000000
100 140               31.250000
0 0 1 0 1
150 190 200 230 260
```

Request 0 100 par aayi aur use 150, 190 aur 230 par tokens mile, isliye wait 50 hai aur phir tokens ke beech 40.

## Samasya samjho

- Log ki line `who` wali request ki hai; lines kisi kram mein nahi hain.
- Wait aur gap milliseconds mein hain, speed per second hai.
- Bina token wali request bhi request hai: uska arrival gina jaata hai.

> **Note:** Teeno numbers ek doosre ko kheenchte hain. Ek saath zyada requests sambhalne se server ki speed badhti hai aur aksar har user ka gap lamba ho jaata hai.

## Hal tak pahuncho

### Example 1: ek dheema jawab

Arrival 5, log mein tokens 70, 10 aur 25 par. Sabse pehla 10 hai, to wait 5. Sabse aakhri 70 hai, to mean gap (70 − 10) / 2 = 30. Asli gaps 15 aur 45 ka mean bhi yahi hai. Speed 65 ms mein 3 tokens: lagbhag 46.15 per second.

**Kyun ye example?** Iska log kram mein nahi hai, aur gaps barabar nahi hain.

### Brute force

Har request ke liye poora log dobara padho. 20,000 requests aur 60,000 lines par ye ek billion se zyada steps hain.

### Optimal

Ek request ke gaps ka sum uska sabse aakhri time minus sabse pehla time hai, beech ke saare times kat jaate hain. Isliye ek hi pass kaafi hai jo har request ki ginti, sabse chhota aur sabse bada time rakhe. `np.bincount`, `np.minimum.at` aur `np.maximum.at` ye request number se karte hain.

## Code likho

Input padho, `read_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: `first[who] = np.minimum(first[who], when)` likhna. Request kai baar aaye to sirf ek write bachta hai.

**User ko first wait aur gap mehsoos hota hai; owner speed ka paisa deta hai.**
