## Samasya

**Pumps do fitters me aise baanto, har badlav par padhne ki cost ke saath, ki bada total sabse chhota ho.**

```text
Input   Output
3 3     8
4 6
5 2
3 7
```

Kabir pehle do pumps leta hai aur Meera padhkar teesra, totals 6 aur 8 bante hain.

## Samasya samjho

- `a_i` aur `b_i` usi pump ke dono fitters ke times hain.
- Padhne ka time sirf kaam sambhalne wale fitter ko judta hai, dono ko nahi.
- Jawab bada total hai, jod nahi.

> **Note:** Pumps ka kram sirf is baat se matter karta hai ki pichhla kisne kiya.

## Hal tak pahuncho

### Example 1: mehenge padhne wale do pumps

s = 1 ke saath pumps (2, 9) aur (9, 2) lo. Meera phir Kabir se Meera 2 aur Kabir 3, to kaam 3 par khatam. Dono Meera ko do to 11. s = 20 ho to split me Kabir 22 ho jaata hai, to ek hi fitter se dono karana, 11, best hai.

**Kyun ye example?** Isse dikhta hai ki padhne ki cost jeetne wala batwara badal sakti hai.

### Brute force

Har pump ke liye dono fitters try karo. 150 pumps par 2 ki power 150 tareeke hain.

### Optimal

Dono totals matter karte hain, lekin index sirf ek chahiye. Meera ke fixed total aur fixed aakhri fitter ke liye Kabir ka chhota total kabhi bura nahi, to sirf wahi rakho. Pump Meera ko dene par index `a_i` badhta hai, aur Kabir aakhri tha to `s` bhi. Kabir ko dene par value me `b_i` judta hai, aur Meera aakhri thi to `s` bhi. Ant me index aur value me se bade ka sabse chhota lo.

## Code likho

Input padho, `earliestFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-fitters-and-the-handover-n-run]]

Time complexity O(n · T), T is the largest total of one fitter hai aur extra space O(T) hai.

Aam galti: "Aakhri fitter" wali do states ko ek kar dena, jisse baad me padhna bachane wala choice kho jaata hai.

**Jab do jod jawab tay karein, to ek ko index aur doosre ko value banao.**
