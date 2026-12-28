## Samasya

**Pooche gaye steps par learning rate batao, jab wo notches mein girta hai aur jab wo smooth girta hai.**

```text
Input                         Output
1                             0.800000000000 0.400000000000 0.200000000000
2 3 0.8000 0.5000 0.2500 20   0.800000000000 0.565685424949 0.200000000000
4 12
0 5 20
```

Step 5 mark 4 ke baad aur 12 se pehle hai, isliye ek notch paar hua aur rate 0.4 hai. Step 20 dono ke baad hai: 0.2.

## Samasya samjho

- Mark ke apne step par hi rate kam ho chuka hota hai.
- Marks kisi bhi kram mein aa sakte hain, aur dohraya mark har baar gina jaata hai.
- Smooth rate ki power ek fraction hai, poora number nahi.

> **Note:** Dono rishtedaar hain. Agar `span` ke har multiple par mark ho aur factor wahi ho, to seedhi har mark par smooth curve ko chhooti hai.

## Hal tak pahuncho

### Example 1: gaanon ki ek shaam

Base 1, factor 0.5, marks 9, 3, 3. Sort karke 3, 3, 9. Step 2 par 0 marks paar: 1. Step 3 par 2 paar: 0.25. Step 10 par 3 paar: 0.125.

**Kyun ye example?** Dohraya mark dikhata hai ki marks ko ginna kyun padta hai, sirf set mein dekhna kaafi nahi.

### Brute force

Har pooche gaye step ko har mark se milao. Dono 20,000 hon to ye 400 million comparisons hain.

### Optimal

Marks ki copy sort karo. Kisi step par ya usse pehle ke marks ki ginti wahi jagah hai jahan wo step apne barabar walon ke baad rakha jaata. Binary search ye jagah saare steps ke liye ek call mein deta hai. Phir `factor` par ginti ke array ki power lo aur `keep` par fractions ke array ki.

## Code likho

Input padho, `turned_down` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((m + q) log m) hai aur extra space O(m + q) hai.

Aam galti: Barabar walon se pehle ki jagah le lena. Tab rate ek step der se girta hai, jo plot mein aasani se chhoot jaata hai.

**Seedhi ek ginti hai, aur sorted list mein ginti ek jagah hai.**
