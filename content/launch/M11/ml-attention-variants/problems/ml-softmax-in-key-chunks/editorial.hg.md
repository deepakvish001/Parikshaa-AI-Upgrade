## Samasya

**Keys ke chunks se exact softmax attention nikaalo, jab har chunk har query ke liye sirf `e + 2` numbers chhodta hai aur merge kisi bhi kram mein hota hai.**

```text
Input     Output
1         1.098612 16.000000
2 1 1 3   1000.861995 17.067826
0
100
2 0
10 6
9.99 12
0 1
1 0
10 30
```

Query 100 ke scores 1000, 999 aur 1000 hain, isliye log Z 1000 plus 2.367879 ka log hai, aur output 40.414553 / 2.367879 = 17.067826 hai.

## Samasya samjho

- State keys ke ek set ke liye hai; wo set kaise bana, isse farq nahi padna chahiye.
- Bina kisi key wali state bhi chahiye, aur aisi do states aapas mein mil sakti hain.
- log Z isliye maanga hai kyunki usse dikhta hai ki jama hua weight sahi hai, sirf mean nahi.

> **Note:** Yahi teen numbers kai machines ke results jodte hain.

## Hal tak pahuncho

### Example 1: ek query ke liye do chunks

Chunk 1 ke scores 1000 aur 998 hain, values 10 aur 20: maximum 1000, sum 1.135335, value sum 12.706706. Chunk 2 ka score 1001 hai aur value 40: 1001, 1, 40. Common maximum 1001 hai, isliye chunk 1 0.367879 se chhota hota hai. Sums 1.417667 aur 44.674536 ban jaate hain, aur output 31.512726 hai.

**Kyun ye example?** Doosre chunk ka score bada hai, isliye pehle ke bane hue sums ko chhota karna padta hai.

### Brute force

Saare scores rakho aur ek softmax lo. 1,500 queries aur 20,000 keys par table mein 30 million numbers hain, 240 MB, aur keys tab tak ja chuki hoti hain.

### Optimal

Sabse bada score $M$, $\exp(\text{score} - M)$ ka sum $S$, aur unhi factors guna values ka sum $T$ rakho. Do states ke liye $M$ bada wala maximum lo; har taraf ke $S$ aur $T$ ko $\exp(M_{own} - M)$ se multiply karo, jo zyada se zyada 1 hai, aur jodo. Overflow ho hi nahi sakta, aur ek key aate hi $S$ kam se kam 1 hota hai. Ant mein $\log Z = M + \log S$ aur $o = T / S$.

## Code likho

Input padho, `merge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · (d + e) + m · p · e) hai aur extra space O(m · (c + p · e)), c being the largest chunk hai.

Aam galti: Khaali chunk ko maximum 0 dena. Agar saare asli scores -20000 ke paas hon, to unka factor 0 ban jaata hai aur sab kho jaata hai.

**Exponentials ke sum ko maximum aur bache hue hisse ke roop mein rakho, to wo kisi bhi sum ki tarah merge hota hai.**
