## Samasya

**Saare booked patients aur zyada se zyada walk-ins ka ilaaj karo, har ek deadline se pehle.**

```text
Input    Output
5        2
3 4 0
2 6 0
3 7 1
2 9 0
4 10 0
```

Booked patient aane par 3 minute wala walk-in hat jaata hai, aur aakhir me 4 minute wala bhi ghar jaata hai. Do chhote walk-ins bachte hain, to jawab 2 hai.

## Samasya samjho

- `d` wo minute hai jab tak ilaaj khatam hona chahiye, shuru nahi.
- Ilaaj ka order tum chunte ho.
- `-1` sirf booked patients ke baare me hai.

> **Note:** Chune hue patients ko deadline order me dekhna hamesha safe hai.

## Hal tak pahuncho

### Example 1: ek booked patient aur teen walk-ins

Walk-ins (4, 4), (2, 5), (2, 8) aur booked (3, 9). Pehla lo: time 4. (2, 5) jodo: time 6, 5 se zyada, to 4 wala hatao, time 2. (2, 8) jodo: time 4. Booked jodo: time 7, jo 9 me fit hai. Do walk-ins.

**Kyun ye example?** Isse dikhta hai ki sabse lamba hatane se sabse zyada time bachta hai aur sirf ek patient jaata hai.

### Brute force

Walk-ins ka har set banakar check karo. 40000 walk-ins ke sets kisi bhi computer ke bas se bahar hain.

### Optimal

Deadline se sort karo. Chalta hua total aur chune walk-ins ka max-heap rakho. Har patient jodo. Jab total abhi ki deadline paar kare, heap se sabse lamba walk-in hatao. Sabse lamba hatane se ginti wahi rehti hai aur used time sabse kam, jo aage madad karta hai. Booked patient kabhi nahi hatta. Heap khali ho aur total phir bhi bada ho, to booked hi fit nahi hote.

## Code likho

Input padho, `mostWalkIns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:physio-booked-and-walk-in-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf naye patient ko hatana, ya sirf ek ko hatana jab lambe booked patient ke liye kai walk-ins jaane chahiye. Total 64-bit me rakho.

**Deadline toote to jo job chhodna allowed hai unme se sabse zyada time wala chhodo.**
