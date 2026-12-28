## Samasya

**Pata karo ki har test sawaal ka kitna hissa training pages mein hu-ba-hu hai, aur clean aur dirty sawaalon ka score compare karo.**

```text
Input                 Output
1                     0.800000 0.000000 0.000000
9 10 3 3 60           0.500000 1.000000
5 8 2 9 4 7 7 1 3
0 0 0 0 0 1 1 1 1
6 8 2 9 4 4 7 7 5 8
0 0 0 0 0 1 1 1 2 2
1 0 1
```

Sawaal 0 ke do runs page 0 mein hain aur wo 80 percent covered hai, isliye dirty hai; baaki do clean hain aur unmein ek sahi tha, isliye 0.5.

## Samasya samjho

- Run ek hi sawaal aur ek hi page ke andar rehta hai.
- Known runs ek doosre par chadh sakte hain; word ek hi baar gina jaata hai.
- Share `line` percent ke barabar ho to bhi dirty hai.

> **Note:** Dirty aur clean ke beech bada farq hi khatre ki ghanti hai. Bharosa clean result par karo, agar kaafi clean sawaal bache hon.

## Hal tak pahuncho

### Example 1: do words ke runs

Page 1 2 3 hai aur sawaal 2 3 1, `n` = 2 ke saath. Run 2 3 known hai, run 3 1 nahi. Teen mein se do words covered hain: 0.667.

**Kyun ye example?** Har akela word page mein hai, phir bhi sawaal poora copy nahi hai.

### Brute force

Har run ko text ki har jagah se compare karo: 60,000 guna 20,000 jagah, har ek mein 13 words tak.

### Optimal

Text aur sawaalon ko ek row mein rakho. Word ka number word khud hai. Lambe run ke liye chhote run ka number aur agla word ek key mein jodo aur keys ko unki rank se badal do, taaki wo chhoti rahein. `n` - 1 rounds ke baad ek membership test known runs dhoond leta hai. Phir har start par +1, har ant ke baad -1 aur ek running sum covered words dikha dete hain.

## Code likho

Input padho, `seen_before` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n (m + w) log(m + w)) hai aur extra space O(m + w) hai.

Aam galti: Page ki seema bhool jaana. Ek page ke aakhri words aur agle ke pehle words milkar aisa run banate hain jo kisi ne likha hi nahi.

**Har run ko ek pakka number do, phir numbers compare karo.**
