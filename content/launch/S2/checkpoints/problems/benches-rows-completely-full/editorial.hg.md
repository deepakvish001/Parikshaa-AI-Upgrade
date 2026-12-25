## Samasya

**Bina khaali seat wali rows gino aur unme pehli batao.**

```text
Input   Output
4 3     2 2
#.#
###
..#
###
```

Row 1 `#.#` hai aur usme gap hai. Row 2 `###` hai, to full hai. Row 3 me do gaps hain. Row 4 full hai. To 2 full rows hain aur pehli row 2 hai.

## Samasya samjho

- `hall` me har row ki ek string hai.
- `#` bhari seat hai aur `.` khaali.
- Row numbers 1 se shuru hote hain, 0 se nahi.

> **Note:** Har row ko akele dekha jaata hai; baaki rows ka koi asar nahi.

## Hal tak pahuncho

### Example 1: teen chhoti rows

Rows `##`, `#.` aur `##` lo. Row 1 me gap nahi, to ginti 1 aur pehli row 1. Row 2 me gap hai. Row 3 me gap nahi, to ginti 2, lekin pehli row 1 hi rehti hai. Jawab 2 1 hai.

**Kyun ye example?** Doosri full row save kiye hue number ko nahi badalni chahiye.

### Brute force

Har row ki bhari seats gino aur wo rows rakho jahan ginti `c` ho. Cost sabse achhe tarike jitni hi hai, kyunki har seat ek baar padhi jaati hai.

### Optimal

Aage se rows par chalo. Har row ko pehle full maano aur `.` dikhte hi badal do. Full rahe to ginti me 1 jodo, aur abhi tak pehli row save nahi hui to `i + 1` save karo.

## Code likho

Input padho, `fullRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:benches-rows-completely-full-run]]

Time complexity O(r · c) hai aur extra space O(1) besides the grid hai.

Aam galti: `i + 1` ki jagah index `i` print karna, ya har full row par number dobara save karna.

**Pehla match sirf ek baar save karo.**
