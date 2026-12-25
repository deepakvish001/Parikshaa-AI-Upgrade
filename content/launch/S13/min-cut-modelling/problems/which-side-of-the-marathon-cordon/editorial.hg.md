## Samasya

**Har pair `u v` ke liye batao ki `u` race zone me aur `v` open zone me saare, kuch ya kisi bhi sabse saste split me nahi hai.**

```text
Input   Output
4 3 5   ALWAYS
1 2 3   SOMETIMES
2 3 3   SOMETIMES
3 4 5   NEVER
1 3     SOMETIMES
2 3
1 2
3 4
2 4
```

Do sabse saste splits ke race zones {1} aur {1, 2} hain. Junction 3 dono ke bahar hai, to `1 3` `ALWAYS` hai. Junction 2 sirf ek ke andar hai, to `2 3` `SOMETIMES` hai. Junction 3 kabhi andar nahi, to `3 4` `NEVER` hai.

## Samasya samjho

- Split har junction ka zone batata hai, un junctions ka bhi jinhe koi road nahi chhooti.
- Sirf race zone se open zone jaane wali roads ka paisa lagta hai.
- Do alag splits wahi roads guard kar sakte hain. Dono gine jaate hain.

> **Note:** Sawaal ki dono shartein ek hi split me sach honi chahiye.

## Hal tak pahuncho

### Example 1: barabar kharch wali ek line

Roads 1 -> 2, 2 -> 3 aur 3 -> 4 lo, har ek ka kharch 2. Race zones {1}, {1, 2} aur {1, 2, 3} sabse saste hain. `3 2` ke liye 3 andar aur 2 bahar chahiye. Akele akele dono mumkin hain, par ek saath kabhi nahi.

**Kyun ye example?** Isse dikhta hai ki `u` aur `v` ko alag alag dekhna galat kyun hai.

### Brute force

`2^(n-2)` splits hain, 500 junctions ke liye bahut zyada.

### Optimal

Maximum flow ke baad split theek tab sabse sasta hai jab koi bachi hui edge race zone se open zone me nahi jaati. To race zone me wo sab hota hai jahan uske members pahunchte hain. `u` andar aur `v` bahar tab chalta hai jab na `u` aur na junction 1, `v` ya `n` tak pahunche. Ye pakka tab hai jab junction 1 `u` tak pahunche aur `v`, `n` tak. Har junction se ek baar search karo aur table rakho.

## Code likho

Input padho, `cordonQuestions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-side-of-the-marathon-cor-run]]

Time complexity one maximum flow, O(n · (n + m)) for reachability, O(1) a question hai aur extra space O(n^2 + m) hai.

Aam galti: sirf khaali jagah wali roads par chalna. Used roads ki ulti edges bhi ginti me hain.

**Ek flow saare minimum cuts bata deta hai, band sets ke roop me.**
