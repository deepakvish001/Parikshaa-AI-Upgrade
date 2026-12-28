## Samasya

**Har photo ko uske saathi ke saath milao aur mel ko dono labels se naapo, har ek ko uske hisse jitna.**

```text
Input           Output
1               3.00000000 2.00000000
2 2 2           2.00000000 4.00000000
4.00 0.00       0.69314718 1.54858735
0.00 8.00
0 1
1 0
0.7500 0.5000
1.00 0.00
0.00 1.00
0.00 1.00
```

Row 0 (3, 2) ban jaati hai aur uske dono scores barabar hain, isliye loss log 2 hai. Row 1 (2, 4) banti hai aur uske paas ek bade aur ek chhote loss ka aadha aadha hai.

## Samasya samjho

- Saathi original batch se aate hain, chahe wo khud bhi milaaye gaye hon.
- Har row ka apna hissa hai, jo photo aur loss dono mein lagta hai.
- Loss har row ka alag diya jaata hai, mean nahi.

> **Note:** Mixup model ko zaroorat se zyada pakka hone se rokta hai: do photos ke beech mein use aadha aadha kehna chahiye.

## Hal tak pahuncho

### Example 1: do classes wala ek mel

Photos 10 aur 2, hissa 0.25: mel 2.5 + 1.5 = 4 hai. Weights 0.5 aur 0 ke saath scores 2 aur 0 hain. Loss class 0 ka 0.127 aur class 1 ka 2.127 hai. Labels 0 aur 1 hon to row ka loss 0.032 + 1.595 = 1.627 hai.

**Kyun ye example?** Yahan kam chance wale label ka hissa bada hai, isliye loss zyada hai.

### Brute force

Rows, entries aur classes par loops likho. Ye sahi hai, par asli batches ke liye plain Python mein dheema hai.

### Optimal

Hisson ko column banao taaki wo har row par failen, aur `x` ko `x[perm]` ke saath milao. Har row ka sabse bada score ghatao; tab har exponential zyada se zyada 1 hai aur jod kam se kam 1. Log chance yaani khiska hua score minus us jod ka log. Index arrays se har row ki do entries lo aur unhe milao.

## Code likho

Input padho, `blend_and_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · k) hai aur extra space O(n · (d + k)) hai.

Aam galti: Pehle chances nikalna aur baad mein unka log lena. Bahut chhota chance 0 ban jaata hai aur uska log infinite hai.

**Photos aur losses ko ek hi hisse se milao, aur log mein hi raho.**
