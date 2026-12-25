## Samasya

**Singer ke naam aur seat number wala teen line ka entry pass print karo.**

```text
Input     Output
Asha 12   MUSIC NIGHT
          Singer: Asha
          Seat: 12
```

Pehli line hamesha title hai. Doosri line me label `Singer:` ke saath naam Asha aata hai, aur teesri me `Seat:` ke saath 12.

## Samasya samjho

- Naam ek word hai, to use padhna aasaan hai aur starter ye kar chuka hai.
- Seat 1 se 500 tak ka poora number hai.
- Capitals, colon aur space bilkul same hone chahiye.

> **Note:** Title poora capital letters me hai. Labels me sirf pehla letter capital hai.

## Hal tak pahuncho

### Example 1: Zoya ke liye pass

Maan lo input `Zoya 7` hai. Pehla print `MUSIC NIGHT` deta hai. Doosra print pehle label aur phir variable likhta hai, to `Singer: Zoya` aata hai. Teesra `Seat: 7` deta hai. Aur kuch print nahi hota.

**Kyun ye example?** Isse dikhta hai ki har test me pass ke sirf do hisse badalte hain, baaki fixed text hai.

### Brute force

Har line ko label aur value jodkar nayi string banao aur teeno strings ek ek karke print karo. Thoda extra kaam hai par check karna aasaan hai.

### Optimal

Har line ke liye ek print lagao. Fixed words quotes ke andar rahte hain. Variable ko bina quotes ke likho, tab uski value print hoti hai, naam nahi. C aur C++ me har line ke ant me new line khud deni padti hai, baaki teen me usual print call ye kar deta hai.

## Code likho

Input padho, `main` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:concert-entry-pass-three-lines-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `name` ke aas paas quotes lagana. Tab har pass par singer ki jagah word name dikhta hai. Colon ke baad space bhool jaana bhi aam galti hai.

**Quotes wala text jaisa likha hai waisa print hota hai; bina quotes ka variable apni value dikhata hai.**
