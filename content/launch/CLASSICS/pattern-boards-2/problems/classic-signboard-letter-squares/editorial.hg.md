## Samasya

**`L` words ke wo saare board batao jinki rows aur columns ek jaise padhe jaayein.**

```text
Input   Output
4 3     2
ten     bat ate tea
bat     bat ate ten
ate
tea
```

Upar `bat` rakhne par doosra column `a` se shuru hota hai, to row 2 `ate` hai. Phir teesra column `te` se shuru hota hai, aur `tea` aur `ten` dono fit hote hain.

## Samasya samjho

- Square symmetric hai: row `i`, column `j` ka letter row `j`, column `i` ke letter ke barabar hai.
- Ek word alag alag rows me dobara aa sakta hai.
- `L = 1` ho to har word akela ek square hai.

> **Note:** Saari rows pehle mat chuno. Har rakhi hui row batati hai ki aage ki rows kaise shuru hongi.

## Hal tak pahuncho

### Example 1: do letters wala square

`ab`, `ba`, `bb` lo. Upar `ab` rakho. Row 2 `b` se shuru honi chahiye, to `ba` phir `bb` try karo. Dono se square banta hai. Upar `ba` ho to row 2 `a` se shuru hoti hai, to sirf `ab` fit hota hai.

**Kyun ye example?** Isse forced beginning dikhta hai, aur ek hi pehli row wale do alag squares bhi.

### Brute force

Har row me har word try karo aur aakhir me columns check karo. 1000 words aur 6 rows par ye lagbhag ek arab arab boards hain.

### Optimal

`k` rows ke baad row `k + 1` ke pehle `k` letters column `k + 1` me likhe ja chuke hain. Aage sirf usi beginning wale words aa sakte hain. Sorted list me wo saath saath hote hain, to binary search pehla dhundta hai, aur aage badhte hue unhe dictionary order me try karo. Dead end turant chhut jaata hai. Rows order me try hoti hain, to squares sorted nikalte hain.

## Code likho

Input padho, `wordSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-signboard-letter-squar-run]]

Time complexity O(n log n + nodes · (L + log n)) hai aur extra space O(n) hai.

Aam galti: Agli row ka sirf ek letter force karna, ya bhoolna ki word dobara use ho sakta hai.

**Jab choices judi hon, to pehli choices se agli ki beginning tay karo.**
