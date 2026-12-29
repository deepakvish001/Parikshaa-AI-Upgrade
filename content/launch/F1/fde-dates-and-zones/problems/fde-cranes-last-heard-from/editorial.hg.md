## Samasya

**Do units mile hue hon tab bhi har machine ka sabse naya kaam ka time nikalo.**

```text
Input
1
{"messages": [{"machine": "TC-04", "ts": 1767225600}, {"machine": "TC-04", "ts": 1767312000500}, {"machine": "MC-2", "ts": "1767229200"}, {"machine": "MC-2", "ts": null}]}

Output
{"MC-2": "2026-01-01T01:00:00Z", "TC-04": "2026-01-02T00:00:00Z"}
```

`1767312000500` milliseconds mein hai, `1767225600` se ek din baad, isliye wahi TC-04 ki aakhri khabar hai.

## Samasya samjho

- Unit ek akeli value ki hoti hai, file ya machine ki nahi.
- Bekaar value chhod di jaati hai, par uski machine jawab mein rehti hai.
- Seconds aur milliseconds ko badalne ke baad hi milaya ja sakta hai.

> **Note:** Customer ke saath kaam karte waqt chhodi hui values bhi gino aur list unhe bhejo. 0 bhejne wale das tracker matlab das tracker theek karne hain.

## Hal tak pahuncho

### Example 1: do school bus, ek purane aur ek naye tracker wali

Bus A pehle 1700000000000 bhejti hai, phir 1700000600. Pehli value milliseconds mein hai aur 1700000000 banti hai. Doosri seconds mein hai, das minute baad ki, aur wahi jeetti hai.

**Kyun ye example?** Chhota number hi baad ka time hai.

### Brute force

Har machine ke liye poori file dekho, uski dates ki list banao aur sort karo. Machines zyada hon to wahi file baar baar padhi jaati hai.

### Optimal

File ek hi baar padho. Jo value seconds maankar jaane hue saalon mein ho, use waise hi lo. 1000 se bhaag dekar wahan aaye to wo lo. Warna chhod do. Har machine ke liye sabse bade poore seconds rakho.

## Code likho

Input padho, `last_heard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(m) for m machines hai.

Aam galti: Pehli row dekhkar poore column ki unit chun lena. Ye tab tak chalta hai jab tak kisi crane par naya tracker na lage.

**Customer jo jaanta hai, yaani mumkin saal, usi se har ek value ko parkho.**
