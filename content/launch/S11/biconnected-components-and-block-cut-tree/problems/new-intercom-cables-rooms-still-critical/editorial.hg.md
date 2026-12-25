## Samasya

**Har nayi cable ke baad wo kamre gino jinke hatne se baaki kamre alag ho jaayein.**

```text
Input   Output
5 3     2
1 2     1
2 3     0
3 4
2 5
1 3
1 4
1 5
```

Pehle sample me kamra 2 ki teen purani cables hain. Wo tabhi safe hota hai jab teeno ek group me hon, teesri nayi cable ke baad.

## Samasya samjho

- Purani cables tree banati hain, to shuru me do ya zyada cables wala har kamra critical hai.
- Cables sirf judti hain, to safe kamra dobara critical nahi banta.
- Wahi cable dobara aa sakti hai aur ho sakta hai kuch na badle.

> **Note:** Loop par hona kaafi nahi: sirf ek kamra share karne wale do loops us kamre ko critical chhodte hain.

## Hal tak pahuncho

### Example 1: ek kamre par do loops

Purani cables 1-2, 2-3, 3-4, 4-5 lo. Kamre 2, 3, 4 critical hain. 1-3 jodo: pehli do cables ek group banti hain, to kamra 2 safe aur ginti 2. 3-5 jodo: aakhri do cables doosra group banati hain. Kamra 4 safe hai, par kamra 3 ke paas do groups hain, to ginti 1.

**Kyun ye example?** Kamra 3 dono loops par hai aur phir bhi critical hai.

### Brute force

Har cable ke baad har kamra hata kar graph search karo. Ye lagbhag q guna n guna n steps hain, 35000 par namumkin.

### Optimal

Tree ko root karo. Har purani cable ka naam uska neeche wala kamra hai. Ek block ki cables ek set me rakho aur set ka sabse upar wala kamra yaad rakho. Jab tak kamre ki cables do ya zyada sets me hain, wo critical hai. u se v tak nayi cable tree path ke saare sets ko ek block banati hai. Dono ends se chadho: current set ke top par jump karo, use upar wali cable ke set se jodo, aur us kamre ki ginti ghatao. Lowest common ancestor par dono sides jodo, sirf agar wo alag hon. Kul milakar joins n se zyada nahi hote.

## Code likho

Input padho, `criticalRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-intercom-cables-rooms-stil-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: path ke andar ke har kamre ko safe maan lena, ya milne wale kamre ko do baar ghatana.

**Do groups ka ek merge theek ek kamre se ek group kam karta hai.**
