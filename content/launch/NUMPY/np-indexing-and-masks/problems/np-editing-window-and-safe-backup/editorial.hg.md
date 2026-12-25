## Samasya

**Ek aisa array kaise lein jo reel mein likhe, aur doosra jo pehle jaisa hi rahe?**

```text
Input       Output
1           1 12 13 14 5
5 2 4 10    2 3 4
1 2 3 4 5
```

Window frames 2, 3 aur 4 ko cover karta hai. Usme 10 jodne se reel ki wahi teen jagah badalti hain, to reel 1, 12, 13, 14, 5 ho jaata hai. Backup ki apni memory hai aur wo ab bhi 2, 3, 4 hai.

## Samasya samjho

- Frame numbers 1 se shuru hote hain par indexes 0 se, isliye slice `l - 1` se shuru hota hai.
- Slice ka stop shaamil nahi hota, isliye `r` hi sahi stop hai.

> **Note:** backup program ke window badalne se pehle lena zaroori hai.

## Hal tak pahuncho

### Example 1: do frames ka window

Reel 5, 6, 7, 8 lo, l = 3, r = 4 aur d = 1. Index 2 se 4 ka slice 7 aur 8 ka view hai. Uski copy 7 aur 8 wala naya array hai. View mein 1 jodne par reel 5, 6, 8, 9 ho jaata hai aur copy 7, 8 rehti hai.

**Kyun ye example?** isse dikhta hai ki ek badlav reel tak jaata hai par copy tak nahi.

### Brute force

Plain lists mein tum chuni hui values doosri list mein copy karte aur phir reel ko position dar position update karte. Kaam ho jaata hai, par list slice hamesha copy hota hai, to aisa window milta hi nahi jisme likha ja sake.

### Optimal

NumPy ka basic slice, jaise `reel[l - 1:r]`, ek naya array object banata hai jo purani memory ko hi dekhta hai. Wahi window hai. Uspar `.copy()` call karne se nayi memory banti hai aur values copy hoti hain, to wo array backup hai. Time sirf backup mein uski length ke hisaab se lagta hai; view banana muft hai.

## Code likho

Input padho, `open_window` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r - l + 1) hai aur extra space O(r - l + 1) hai.

Aam galti: ye samajhna ki slice ko backup bana kar rakhna safe hai, jaisa Python list mein hota hai; NumPy mein original badalte hi wo bhi badal jaata hai.

**Slice usi data ko dekhta hai, aur apna data sirf copy ke paas hota hai.**
