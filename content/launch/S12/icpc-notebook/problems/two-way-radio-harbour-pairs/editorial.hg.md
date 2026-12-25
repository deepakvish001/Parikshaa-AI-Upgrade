## Samasya

**Un harbour pairs ko gino jinki doori dono ki radio reach se zyada nahi.**

```text
Input     Output
4         3
5 2 9 1
1 2 2
2 3 3
2 4 1
```

Reach 5, 2, 9, 1 me pairs (1,2), (1,3) aur (2,4) dono reach ke andar hain. Harbour 4 sirf 1 tak pahunchta hai, to sirf padosi 2 se baat karta hai.

## Samasya samjho

- Shart wahi hai ki doori chhoti reach se zyada na ho.
- Doori channels ke saath unki length jodkar naapi jaati hai.
- Reach 0 wala kisi se baat nahi karta, kyunki har doosra harbour kam se kam 1 door hai.

> **Note:** Dono siron ko maanna padta hai, to ek tagda radio kaafi nahi.

## Hal tak pahuncho

### Example 1: ek centre aur do branches

Centre harbour c ki reach 4 lo, aur do padosi x aur y, dono 2 door, reach 4 aur 3. Bachi reach x ki 2 aur y ki 1 hai. x aur y ko doori 2 doosre ke a ke andar chahiye: 2, 1 se zyada hai, to wo baat nahi karte. Dono c se baat karte hain. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki centre ke zariye har taraf apni shart lekar aati hai.

### Brute force

Har harbour se tree search karke har doosre ko check karo. 30000 harbours par ye 450 million pairs hain.

### Optimal

Ek centroid lo. d doori aur r reach wale harbour ke liye `a = r - d` lo; a negative ho to hata do. Alag branches ke do harbours tab baat karte hain jab `d_j ≤ a_i` aur `d_i ≤ a_j`. Component ke saare points me aise pairs gino: points ko badhte a me chalo, har wo point daalo jiska d us a tak ho, aur Fenwick tree se poochho ki daale hue kitno ki bachi reach kam se kam d hai. Khud se match hatao aur aadha karo. Phir har branch ke andar wahi ginti ghatao, aur branches me aage badho. Centroid khud point (0, r) hai.

## Code likho

Input padho, `talkingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-way-radio-harbour-pairs-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: same-branch pairs ghatana bhoolna, ya dono me se sirf ek shart lagana.

**Dono siron ki limit har centroid par do-dimension ki ginti ban jaati hai.**
