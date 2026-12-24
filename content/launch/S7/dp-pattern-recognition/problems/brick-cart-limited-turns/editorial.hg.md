## Samasya

**Sabse zyada intein wala right aur down raasta dhoondo jo zyada se zyada k baar direction badle.**

```text
Input   Output
3 3 1   8
1 2 3
0 9 1
4 0 1
```

Ek turn me sirf do kinaare wale raaste hain, aur upar wala 8 deta hai.

## Samasya samjho

- Dono siron wale squares ki intein bhi milti hain.
- Turn matlab right aur down ke beech badlaav.
- `-1` tab aata hai jab kam se kam turns bhi `k` se zyada hon.

> **Note:** Sabse ameer raasta aksar zigzag hota hai, isliye limit jawab ko bahut badalti hai.

## Hal tak pahuncho

### Example 1: lalach wala beech

Rows 0 0 0 aur 0 7 0 wale 2 by 3 maidan me ek turn ke saath right, down, right 7 se guzarta hai par do baar mudta hai. Down, right, right ek baar mudta hai aur 7 bhi leta hai.

**Kyun ye example?** Do raaste ek hi inaam se guzarte hain, par handle ka niyam sirf ek maanta hai.

### Brute force

Har raasta chalo aur turns gino. 150 by 150 maidan me raaste bahut zyada hain.

### Optimal

Ek hi square par do raaste alag hain agar aakhri chaal ya turn count alag ho. Isliye har direction aur turn count ke liye ek value rakho. Right chaal same count wali right state se aati hai, ya ek kam turn wali down state se. Down chaal iska ulta hai. Row by row bharo aur aakhri square ka best lo.

## Code likho

Input padho, `mostBricks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brick-cart-limited-turns-run]]

Time complexity O(r · c · k) hai aur extra space O(c · k) hai.

Aam galti: pehli chaal ko bhi turn ginna.

**Jab niyam is par tika ho ki aap kaise aaye, to wo baat state me daalo.**
