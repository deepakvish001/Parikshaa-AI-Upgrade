## Samasya

**Har request ke liye van chuno taaki total fuel kharcha sabse kam ho.**

```text
Input        Output
5 0 10 1 2   7
2 8 2 8 3
```

Van A 2 par aur van B 8 par tik jaati hain, kul 6 me. Aakhri request par van A ek kilometre aur chalti hai, to jawab 7 hai.

## Samasya samjho

- Kram tay hai, to sirf van ka chunaav maayne rakhta hai.
- Khaali van ko pehle se hilana kabhi fayda nahi deta: baad ki seedhi drive lambi nahi hoti.
- Kharcha 32 bits se bada ho sakta hai.

> **Note:** Rates alag hain, isliye yaad rakhna padta hai ki aakhri trip kis van ne ki.

## Hal tak pahuncho

### Example 1: ek switch jo fayda deta hai

Van A 0 par rate 1, van B 20 par rate 1, requests 3, 18, 4. Van A 3 leti hai, van B 18, aur van A 4. Kharcha 3 + 2 + 1 = 6 hai, jabki akeli ek van 3 + 15 + 14 = 32 deti.

**Kyun ye example?** Isse dikhta hai ki khaali van ki jagah kyun rakhni padti hai.

### Brute force

Vans ki jagahon ke har pair ka sabse sasta kharcha rakho. Khaali van kisi bhi purani request par ho sakti hai, to ye quadratic hai.

### Optimal

Request i ke baad ek van x[i] par hai. Kaunsi van hai, uske hisaab se do tables rakho, jinka index doosri van ki jagah y hai. Wahi van agli request le to har entry barabar badhti hai, jo ek number me rehti hai. Doosri van le to nayi khaali jagah x[i] hai aur value cost[y] + rate · |y − x| ka minimum hai. x par baanto: left entries ke liye cost − rate·y aur right ke liye cost + rate·y, har ek minimum ka Fenwick tree. Entries sirf chhoti hoti hain, to itna kaafi hai.

## Code likho

Input padho, `cheapestFuel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-fish-vans-ordered-pickups-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Har baar wahi van bhejna jo is request ke liye sasti hai. Wo van aage ki sab cheezon se door reh sakti hai.

**Jab ek server ki jagah pata ho, to doosre ki jagah state me rakho aur sabko ek saath update karo.**
