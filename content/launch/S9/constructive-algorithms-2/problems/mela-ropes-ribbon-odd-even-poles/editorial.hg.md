## Samasya

**Har rassi ka sira aise chuno ki har khambe ko farmaish ke hisaab se odd ya even ribbon milein.**

```text
Input     Output
4 4       YES
1 1 0 0   2 3 3 1
1 2
2 3
3 4
4 1
```

4 rassiyon ke ring me do khambe odd aur do even maangte hain; chune hue tareeke me 1, 1, 2 aur 0 ribbon milte hain.

## Samasya samjho

- Har rassi theek ek ribbon deti hai.
- `need[i]` sirf odd ya even batata hai.
- Jo khambe rassiyon se jude nahi, wo ek doosre ki madad nahi kar sakte.

> **Note:** Ek jude group me ribbon counts ka jod uski rassiyon jitna hota hai, to odd maangne wale khambon ki parity wahi honi chahiye.

## Hal tak pahuncho

### Example 1: teen khambon ki chain

Chain 1–2–3, farmaish odd, even, odd. Khamba 3 leaf hai aur odd chahta hai, to rassi 2–3 ka ribbon use milta hai. Khambe 2 ke paas kuch nahi aur use even chahiye, to rassi 1–2 ka ribbon khambe 1 ko. Khamba 1 odd ho gaya.

**Kyun ye example?** Leaf majboor hai, aur use hatane ke baad agla khamba bhi majboor hai.

### Brute force

Saare 2^m chunaav aazmao. Sirf kuch hi rassiyon par chalta hai.

### Optimal

Breadth-first search se spanning forest lo. Baaki har rassi ko koi bhi sira do. Phir khambon ko aakhri mile se pehle tak dekho. Har non-root khambe ki ek rassi bachi hai, parent wali: parity abhi galat hai to khambe ko do, warna parent ko. Sirf root chun nahi sakta. Wo galat bacha to group ki parity hi galat thi aur koi tareeka nahi.

## Code likho

Input padho, `tieRibbons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-ropes-ribbon-odd-even-pol-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf saare khambon ka total check karna. Do group galat ho sakte hain aur total sahi dikhe.

**Spanning tree me theek utni free edges hoti hain ki ek ko chhod har parity theek ho jaaye.**
