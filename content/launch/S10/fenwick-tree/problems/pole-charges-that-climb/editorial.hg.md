## Samasya

**Orders poles ki ek range par badhti rakam jodte hain; ek pole ki rakam batao.**

```text
Input        Output
6 7          16
1 2 5 10 3   21
2 4          0
1 4 6 1 1    18
2 5
2 1
1 1 3 5 0
2 3
```

Har jawab un orders ka jod hai jo pole ko cover karte hain: pehli rakam aur l se doori guna step.

## Samasya samjho

- Order ke pehle pole ko `a` milta hai, `a + d` nahi.
- `l..r` ke bahar ke poles ko kuch nahi milta.
- Sawaal orders ke beech aate hain aur sirf pehle wale orders dekhte hain.

> **Note:** Ek order 10^5 poles cover kar sakta hai, to har pole ko chhoona slow hai.

## Hal tak pahuncho

### Example 1: ek order, do sawaal

Order (3, 6, 8, 5) 8, 13, 18, 23 deta hai. Formula me ye pole number ka 5 guna, jod 8 − 15 = −7 hai. Pole 4 par 5·4 − 7 = 13 aata hai, aur pole 6 par 23.

**Kyun ye example?** Isse dikhta hai ki ek negative constant aur ek slope poori seedhi bata dete hain.

### Brute force

Har order ki range par loop chalao. 10^5 lambe orders se hi karib 10^10 additions ho jaate hain.

### Optimal

Order ke andar pole i ko a + d(i − l) milta hai, yaani d·i + (a − d·l). Ye do numbers d aur a − d·l range ke har pole ke liye ek hi hain. To ek structure me range par d jodo aur doosre me a − d·l. Har ek differences par binary indexed tree hai: l par jodo, r+1 par ghatao, prefix sum se padho. Kai orders wale pole ko unke slopes ka jod S aur constants ka jod B milta hai. Jawab S·i + B hai. 64-bit integers lo: total karib 10^14 tak jaata hai.

## Code likho

Input padho, `poleCharges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pole-charges-that-climb-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: d·(i − l + 1) likhna, jisse pehle pole par ek step zyada lagta hai.

**Linear addition do constant additions hain: ek slope ke liye, ek constant ke liye.**
