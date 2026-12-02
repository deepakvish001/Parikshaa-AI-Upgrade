S3 ke error log me har galti ki 1 row thi. Ab har row ko ek **category** do. Categories ke saath tum gin sakte ho, aur ginti batati hai ki pehle kya theek karna hai.

| category | kya hua | ek aam row |
|---|---|---|
| **misread** | tumne poochhe gaye problem se alag problem solve kiya | "at most k" ko "exactly k" padha; 1-based jawab 0-based print kiya |
| **edge** | idea sahi tha, ek khaas case nahi | n = 1, saari values barabar, khaali jawab, aakhri element |
| **overflow** | koi value 2^31 - 1 (ya 2^63 - 1) ke paar gayi | 10^9 tak ki 2·10^5 values ka sum `int` me rakha |
| **algorithm** | idea hi galat tha ya bahut dheema | bina kaaran ka greedy idea; n = 2·10^5 ke liye O(n^2) |
| **io-lang** | dheema input ya output, ya language ka jaal | 10^6 lines ke loop me `endl`; Java me `Scanner`; `-7 / 2` -3 hai |

Ek row me 6 chhote khaane hain: tareekh, problem, verdict, category, kya galat hua, aur agli baar ka niyam. Har ek 1 line, koi nibandh nahi:

```text
12 Mar | stall-rent | WA test 14 | overflow | rent * days in int | a product of 2 values up to 10^5: use long long / long
```

2 aadatein log ko kaam ka banati hain:

- **Har row ki 1 category: pehla kaaran.** Agar tumne statement galat padha aur code bhi overflow hua, to row misread hai. Overflow ko apni alag row tabhi milti hai jab wo waise bhi fail hota.
- **Har hafte gino.** Jo category 3 ya zyaada baar aaye, wo tumhari pre-submit checklist me 1 sawaal banti hai, jaise "kya maine n = 1 try kiya?". Hal kiya udaharan 2 yahi ginti karta hai.

Kahan rakhein: ek saadi text file ya spreadsheet kaafi hai. Parikshaa me tum row ko problem ke page ke note me likh sakte ho. Ek automatic mistake notebook, jo har WA aur TLE ko khud category me daale, planned hai par abhi bana nahi.
