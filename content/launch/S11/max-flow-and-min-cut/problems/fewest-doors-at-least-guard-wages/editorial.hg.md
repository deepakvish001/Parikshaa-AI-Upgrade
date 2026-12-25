## Samasya

**Room n ko room 1 se sabse kam total pay me alag karo, aur phir sabse kam darwazon se.**

```text
Input   Output
4 4     5 1
1 2 5
2 3 2
2 3 3
3 4 9
```

1 aur 2 ke beech ka darwaza 5 ka hai, aur 2 aur 3 ke dono darwaze milkar bhi 5 ke. Pehle choice me ek darwaza hai, to jawab 5 1.

## Samasya samjho

- Darwaza dono taraf chalta hai.
- Pehle pay dekha jaata hai; darwazon ki ginti sirf barabari todti hai.
- Jo rooms pehle se alag hain unke liye kuch nahi chahiye.

> **Note:** Scale ki hui capacities ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: kam darwazon wala sabse sasta cut beech me hai

Gate se hall tak 2-2 ke do darwaze, hall se store tak 4 ka ek, aur store se costume room tak 2-2 ke do lo. Teeno jagah 4 lagte hain. Beech wali me ek hi darwaza hai, to jawab 4 1.

**Kyun ye example?** Flow code aam taur par kisi ek sire ke paas wala cut deta hai, aur yahan dono siron par do darwaze hain.

### Brute force

Gate side ke rooms ka har set try karo aur bahar jaane wale darwaze gino. 200 rooms par ye namumkin hai.

### Optimal

Sabse sasta lock minimum cut hai, jisme har darwaza dono taraf chalta hai. Kam darwazon ko pasand karne ke liye har darwaze ko capacity c * (m + 1) + 1 do. Tab locked darwazon ka set pay * (m + 1) + ginti ka padta hai. Ginti zyada se zyada m hai, pay ki ek unit se chhoti, isliye pehle pay milaaya jaata hai aur ginti sirf barabar pay me. Ek maximum flow dono deta hai: m + 1 se divide karo.

## Code likho

Input padho, `cheapestLock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-doors-at-least-guard-wa-run]]

Time complexity O(max flow) hai aur extra space O(n + m) hai.

Aam galti: flow ke baad jo bhi cut bacha, uske darwaze gin lena.

**Cut ke andar tie todne ke liye doosra goal capacity ke chhote hisse me daalo.**
