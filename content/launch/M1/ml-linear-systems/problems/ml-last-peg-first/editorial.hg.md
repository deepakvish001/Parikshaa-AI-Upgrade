## Samasya

**Pata karo ki har khoonti kitni ghumani hai taaki har taar theek apne target jitna hile, saari dhunon ke liye.**

```text
Input   Output
1       0.500000
3 1     2.000000
2 1 3   3.000000
0 4 2
0 0 5
12
14
15
```

Khoonti 2 ko 15 / 5 = 3 ghumna hai. Taar 1 ke liye 8 bachta hai, isliye khoonti 1 ka ghumaav 2, aur taar 0 ke liye 1, isliye khoonti 0 ka ghumaav 0.5.

## Samasya samjho

- `U` ki row `i` taar `i` ki hai, column `j` khoonti `j` ka hai.
- Diagonal ke neeche ke numbers notes hain, unhe kabhi nahi padhna.
- `B` ka har column ek alag dhun hai, aur `X` ka shape `B` jaisa hai.

> **Note:** Aakhri taar sirf ek khoonti ki sunta hai. Poori table ka khula darwaza wahi hai.

## Hal tak pahuncho

### Example 1: do taar

Maan lo `U` ki rows 3, 2 aur 0, 5 hain, aur targets 16 aur 10. Aakhri row kehti hai ki 5 guna ghumaav 10 hai, isliye khoonti 1 ka ghumaav 2. Wo taar 0 ko 4 hila chuki hai. Taar 0 ko abhi 12 chahiye, isliye khoonti 0 ka ghumaav 12 / 3 = 4.

**Kyun ye example?** Isme dono kaam dikhte hain: pata khinchaav ghatao, phir divide karo.

### Brute force

Ek ke baad ek dhun ko har number par loop chala kar solve karo. 200 taar aur 200 dhunon ke liye ye lagbhag 4 million dheeme Python steps hain.

### Optimal

Aakhri row se pehli row tak chalo. Row `i` par pahunchte hi `X` ki neeche wali saari rows taiyaar hain. `U` ki row `i` ka diagonal ke baad wala hissa, un rows ke saath guna, har dhun ka khinchaav ek saath deta hai. Use `B` ki row `i` se ghatao aur diagonal number se divide karo.

## Code likho

Input padho, `peg_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 k) hai aur extra space O(n k) hai.

Aam galti: Poori table kisi general solver ko de dena. Wo pencil notes bhi padh leta hai, aur jawab bina kisi error ke galat aata hai.

**Wahan se shuru karo jahan ek hi unknown bacha ho, aur jo pata hai use upar le jao.**
