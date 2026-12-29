## Samasya

**Jo parents nahi hain unhe dhoondo, har ek ko ek baar batao, aur un bachchon ko load karo jinke paas sab kuch hai.**

```text
Input
1
{"schools": ["GPS-04", "KV-2"], "sections": [{"row": 2, "school": "GPS-04", "section": "A"}, {"row": 3, "school": "KV-2", "section": "A"}, {"row": 4, "school": "GPS-09", "section": "A"}], "children": [{"row": 2, "id": "S1", "school": "GPS-04", "section": "A", "sibling": null}, {"row": 3, "id": "S2", "school": "GPS-04", "section": "B", "sibling": null}, {"row": 4, "id": "S3", "school": "GPS-09", "section": "A", "sibling": null}, {"row": 5, "id": "S4", "school": "GPS-04", "section": "B", "sibling": "S1"}, {"row": 6, "id": "S5", "school": "KV-2", "section": "A", "sibling": "S77"}], "known": ["S50"]}

Output
{"load": [2, 6], "missing": [{"children": [4], "sections": [4], "value": "GPS-09", "what": "school"}, {"children": [3, 5], "sections": [], "value": "GPS-04/B", "what": "section"}, {"children": [6], "sections": [], "value": "S77", "what": "child"}]}
```

`GPS-09` dono sheets se maanga gaya hai, isliye do lists wali ek entry hai. Rows 3 aur 5 ek hi section ka intezaar karti hain. Row 6 ka sibling anjaan hai, aur isse bachcha nahi rukta.

## Samasya samjho

- Section ki pehchaan uska school aur naam dono saath mein hain.
- School hi na ho to uske sections ka sawaal nahi uthta.
- Sibling sach mein andar jaata ho, ya pehle se system mein ho.

> **Note:** Pehle parents load karo, phir bachche, aur ek hi transaction mein, warna beech mein ruk jaane par wahi anaath rows bachti hain jinse bachna tha.

## Hal tak pahuncho

### Example 1: do behnein jo ek doosre ka naam leti hain

Row 2 ki `S1` `S2` ka naam leti hai, aur row 3 ki `S2` `S1` ka. Pehla chakkar dekhta hai ki dono ke paas school aur section hai. Tabhi load hone wale bachchon ka set poora hota hai, aur doosra chakkar dono naam usmein paata hai.

**Kyun ye example?** Ek hi chakkar mein upar wali behen ko hamesha bataya jaata hai ki neeche wali nahi hai.

### Brute force

Har bachche ke liye lists mein dobara dhoondo: saare schools, saari section rows, saare bachche. Jawab sahi hai, par 400 bachchon mein sirf siblings ke liye 160,000 jode dekhe jaate hain.

### Optimal

Schools ek set mein daalo aur asli schools ke sections pairs ke set mein. Har bachche ka faisla karo: school nahi, section nahi, ya andar jaata hai. Andar jaane walon ka set banao, pichhle saal ki IDs jodo, aur siblings dekho. Ek dict, jiski key na hone wali cheez hai, rows jama karta hai.

## Code likho

Input padho, `missing_parents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + c) for s section rows and c children, and sorting what is missing hai aur extra space O(s + c) hai.

Aam galti: Section ko sirf uske naam se dekhna. Lagbhag har school mein `B` hota hai, isliye check kabhi fail nahi hota, aur bachcha aise section mein khada hai jo hai nahi.

**Na hone wale parent ko ek baar batao, aur uske bachchon ko uske peeche rukne do.**
