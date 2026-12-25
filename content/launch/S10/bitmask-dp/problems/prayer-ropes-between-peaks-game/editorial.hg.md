## Samasya

**Dono perfect khelein to pehle club ke sikke minus doosre ke sikke batao.**

```text
Input   Output
3 3     -9
2 3 4
1 2
2 3
1 3
```

Pehli rassi koi bhi ho, do chotiyon par ek rassi bachti hai. Doosra club teeno chotiyan le leta hai, to margin -9 hai.

## Samasya samjho

- Choti ke sikke us club ko milte hain jo uski aakhri rassi baandhta hai.
- Sikke lene ke baad wahi club dobara baandhta hai.
- Margin pehle club ki taraf se hai aur negative ho sakta hai.

> **Note:** Rassiyan zyada se zyada 18 hain, to bandhi rassiyon ke sets zyada se zyada `2^18`.

## Hal tak pahuncho

### Example 1: rassiyon ka triangle

Triangle par sikke 2, 3 aur 4 hain. Kisi bhi pehli rassi ke baad agla club ek aur rassi se ek choti jeetta hai, phir aakhri rassi se baaki dono. Use 9 sikke milte hain.

**Kyun ye example?** Pehle club ko chalna hi padta hai, aur wo triangle khole bina nahi reh sakta.

### Brute force

Rassiyon ka har order try karo. 18 rassiyon par karib 6 · 10^15 orders hain.

### Optimal

Aage kya ho sakta hai, ye sirf is par tika hai ki kaunsi rassiyan bandhi hain. Le liye gaye sikke aage ke chunav nahi badalte. To `best[mask]` wo margin hai jo chalne wala club ab bhi bana sakta hai. Ek bachi rassi baandho aur set `after` pao. Agar wo chotiyan poori karti hai, to wahi club phir chalta hai: score `gain + best[after]`. Warna doosra club chalta hai, aur uska margin hamara nuksaan hai: `-best[after]`. Sabse bada score lo. Poore set ki value 0 hai, aur bade masks chhote se pehle bante hain.

## Code likho

Input padho, `bestMargin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:prayer-ropes-between-peaks-gam-run]]

Time complexity O(m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: har choti milte hi le lena. Kabhi club ko sikke chhod dene chahiye taaki doosra lambi chain kholne par majboor ho.

**Score wale game me agle chalne wale ka margin rakho; sign tabhi ulta karo jab baari sach me badle.**
