## Samasya

**Sabse lamba block dhoondo jo zyada se zyada ek bori chhodne par lagbhag barabar ho jaaye.**

```text
Input          Output
6 2            4 1
5 6 12 7 4 9
```

5, 6, 12, 7 me se 12 chhodo to 5, 6, 7 bachte hain, jinka spread 2 `d` ke barabar hai.

## Samasya samjho

- Chhodi hui bori bhi length me gini jaati hai.
- `d` rakhi hui sabse bhaari aur sabse halki bori ke farak ki limit hai.
- Sirf ek bori chhod sakte hain, chahe do ka wazan ek jaisa ho.

> **Note:** Beech ka wazan chhodne se maximum ya minimum nahi badalta, to fayda nahi hota.

## Hal tak pahuncho

### Example 1: ek halka ajnabi

`d = 1` aur wazan 6, 6, 2, 7, 6 lo. Poori line me 2 chhodne par 6, 6, 7, 6 bachte hain jinka spread 1 hai, to saari 5 boriyan even block banati hain. Agar line me ek 15 bhi hota, to ek bori chhodna kaafi nahi hota.

**Kyun ye example?** Isse dikhta hai ki chhodi jaane wali bori halki bhi ho sakti hai.

### Brute force

Har block sort karke dono choices dekho. Sabse bade size par karib 5 billion blocks hain.

### Optimal

Block me maximum chhodne par spread `max2 - min1` hai, aur minimum chhodne par `max1 - min2`, jahan number us sire se rank hai. Inme se ek `d` tak ho to block even hai. Even block ke andar ka har block bhi even hai, kyunki wahi bori chhodi ja sakti hai. To right end ek step badhao, aur jab tak window even na ho left end badhao. Window ke wazan multiset me rakho, jo do sabse chhoti aur do sabse badi values `O(log n)` me deta hai.

## Code likho

Input padho, `longestEven` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:even-block-drop-one-sack-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: agle alag wazan ko doosra sabse bada maan lena. Do barabar bhaari boriyan do boriyan hain.

**Ek removal allowed ho to dono siron ke do extremes rakho.**
