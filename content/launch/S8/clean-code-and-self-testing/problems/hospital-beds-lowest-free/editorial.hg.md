## Samasya

**Har aane wale patient ko aakhir me kaunsa bed mila, batao.**

```text
Input   Output
2 6     1 2 0 1
A 1
A 2
A 3
A 4
L 3
L 1
```

Patient 1 aur 2 bed 1 aur 2 lete hain. Patient 3 aur 4 wait karte hain. Patient 3 chala jaata hai. Patient 1 jaata hai, to patient 4 bed 1 leta hai.

## Samasya samjho

- Khaali bed tabhi hota hai jab line khaali ho.
- Jaane wala ya to bed par hai ya line me.
- Jawab arrivals ke hisaab se hai, beds ke nahi.

> **Note:** Koi wait kar raha ho to khaali hua bed free set me jaata hi nahi: seedha line ko milta hai.

## Hal tak pahuncho

### Example 1: teen beds, ulte kram me khaali

3 beds me patient 1, 2, 3 bhar jaate hain. Patient 3 jaata hai, phir patient 1. Bed 3 aur 1 khaali hain. Agla patient bed 1 leta hai, bed 3 nahi, aur uske baad wala bed 3.

**Kyun ye example?** Isse sabse chhota number aur sabse haal me khaali hua, dono alag dikhte hain.

### Brute force

Khaali bed ke liye har bed dekho aur jaane walon ko line ke beech se hatao. 50000 beds aur 50000 aur events par ye arbon steps hai.

### Optimal

Kabhi use na hue beds counter se diye jaate hain, aur khaali hue beds min-heap me rehte hain; khaali hua bed hamesha counter se chhota hota hai. Waiting patients queue me hain. Bina bed wale jaane wale ko sirf mark karo. Bed khaali ho to front ke marked patients hatao, phir agle ko bed do ya heap me daalo.

## Code likho

Input padho, `assignBeds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-beds-lowest-free-run]]

Time complexity O(q log k) hai aur extra space O(k + q) hai.

Aam galti: line chhod chuke patient ko bed de dena.

**Lazy deletion: abhi mark karo, saamne aaye to chhod do.**
