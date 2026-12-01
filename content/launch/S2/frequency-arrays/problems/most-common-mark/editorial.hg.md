## Samasya

**`n` marks `0` se `100` tak ke whole numbers hain. Wo mark print karo jo sabse zyada students ko mila, aur kitne students ko mila. Tie par aisa sabse chhota mark print karo. `mostCommonMark(marks)` likho.**

```text
Input                    Output
7                        45 3
45 82 45 90 82 45 82
```

`45` aur `82` dono teen baar aate hain. Tie chhote mark ko jaata hai, isliye jawab `45 3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Jab samasya "sabse zyada" maange, to code se pehle hamesha poochho "aur agar do barabar hon?". Tie ka niyam ek tulna ka chinh tay karta hai, aur yahan sabse aam bug wahi chinh hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **marks** milte hain, har ek **`0` se `100`** tak.
- Hume **sabse badi ginti** wala mark chahiye, sabse bada mark nahi.
- Hum **do numbers** print karte hain: mark aur uski ginti.
- **Tie** par **sabse chhota** mark jeetta hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct MarkCount {
    int mark;
    int count;
};

MarkCount mostCommonMark(const vector<int>& marks) {
    // return the most common mark and its count
}
```

Hum do fields wala ek chhota record lautate hain, kyunki jawab do numbers hain jo saath me hi matlab rakhte hain.

### Marks ke baare me sawaal

- Kya zero students ho sakte hain? **Nahi**, `n ≥ 1`.
- Kya mark `0` ho sakta hai? **Haan**. Jo student absent tha ya paper khaali chhoda, use `0` milta hai.
- Kya mark `100` ho sakta hai? **Haan**.
- Kya mark negative ya fraction ho sakta hai? **Nahi**.

### Output ke baare me sawaal

- Kya hamesha jawab hota hai? **Haan**, kam se kam ek mark ki ginti `1` ya zyada hoti hai.
- Agar saare marks alag hon to? Tab har ginti `1` hai, sab barabar, aur sabse chhota mark jeetta hai.

> **Note:** Range `0` se `100` me **101** values hain, `100` nahi. Dono sire ginna ek achhi aadat hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
37               ->  37 1
```

**Kyun ye example?** Ek student. Sabse chhote input ko bhi asli jawab chahiye, ginti `1` ke saath.

```text
0 100 0 55 0     ->  0 3
```

**Kyun ye example?** Jeetne wala mark `0` hai, pehla box. Jo code box `0` bhool jaaye, wo yahan fail hota hai.

```text
45 82 45 90 82 45 82   ->  45 3
```

**Kyun ye example?** Do marks top par barabar hain, aur bada wala, `82`, input ki aakhri value hai. Ye tie ka niyam jaanchta hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Jawab sirf is par nirbhar hai ki har mark **kitni baar** aaya, kram par nahi.
- Sirf `101` mumkin marks hain, isliye `101` boxes wala count array sasta hai.
- Ginti taiyaar hone ke baad "sabse common" bas **sabse bada box** hai, aur hum uska **index** rakhte hain, kyunki index hi mark hai.

### Brute force

Har mark `v` ke liye `0` se `100` tak, poori list dekho aur `v` gino. Agar uski ginti ab tak ke best se badi ho, to `v` rakho.

```python
best_mark, best_count = -1, -1
for v in range(0, 101):
    c = 0
    for x in marks:
        if x == v:
            c += 1
    if c > best_count:
        best_mark, best_count = v, c
```

Ye sahi hai, aur `101` marks ke saath kaafi tez bhi. Par ek sawaal ke liye ye list `101` baar padhta hai. Agar marks `1000` ya `10^5` me se hote, to ye bahut dheema ho jaata.

### Optimal

Chalo kaam ko do seedhe loops me baant dete hain.

**Loop 1: gino.** `cnt` me `101` boxes, sab `0`. Har mark `x` ke liye `cnt[x]++` karo.

**Loop 2: sabse bada box dhoondho.** `best = 0` se shuru karo, pehla box. `v` ko `1` se `100` tak chalao. Agar `cnt[v] > cnt[best]`, to `best = v` karo.

Isse tie par sabse chhota mark kyun milta hai? Hum **upar ki taraf** chalte hain, aur `best` sirf **strictly badi** ginti par badalte hain. Baad me aaya **barabar** ginti wala mark pehle wale, chhote mark ki jagah kabhi nahi leta.

```python
def most_common_mark(marks):
    cnt = [0] * 101
    for i in range(len(marks)):
        x = marks[i]
        cnt[x] += 1
    best = 0
    for v in range(1, 101):
        if cnt[v] > cnt[best]:
            best = v
    return best, cnt[best]
```

Chalo `45 82 45 90 82 45 82` par index 0 se haath se chalate hain.

Loop 1: `cnt[45]` `1`, `2`, `3` hota hai; `cnt[82]` `1`, `2`, `3` hota hai; `cnt[90]` `1` ban jaata hai. Baaki har box `0` rehta hai.

Loop 2, `best = 0` aur `cnt[0] = 0` ke saath:

- `v = 1` se `44`: har ginti `0` hai, aur `0 > 0` false hai.
- `v = 45`: `3 > 0`, to `best = 45`.
- `v = 82`: `3 > 3` false hai, to `best` `45` hi rehta hai.
- `v = 90`: `1 > 3` false hai.

Hum `45` aur `cnt[45] = 3` lautate hain.

Ek galat raasta jo dekhna chahiye: `>` ki jagah `>=` likh do. `v = 82` par `3 >= 3` true hai, to `best` `82` par chala jaata hai, aur hum `82 3` print karte hain. **Seekh: upar chalte hue `>` pehla (sabse chhota) winner rakhta hai; `>=` aakhri (sabse bada).**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` me `101` boxes hain, taaki `cnt[100]` sahi ho? Haan.
- Kya `best` box `0` se shuru hota hai, taaki mark `0` bhi daud me ho? Haan.
- Kya tulna strict `>` hai? Haan, tie ke niyam ke liye.
- Kya hum `best` ki ginti lautate hain, aakhri `v` ki nahi? Haan: `cnt[best]`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehle ginne wala loop, phir wo walk jo best box chunti hai.

[[visual:most-common-mark-dry-run]]

### Time complexity kya hai?

Loop 1 `O(n)` hai. Loop 2 hamesha `101` boxes par chalta hai, ek tay maatra. Time complexity `O(n + 101)` hai, yaani `O(n)`.

### Space complexity kya hai?

Count array ke liye `O(101)` extra, ek tay size.

### Dilchasp observations

- Ye wahi purana "running maximum" walk hai, bas input ki jagah **count array** par.
- Tie ka niyam do faislon se milkar aata hai: walk ki **disha** aur tulna ka **chinh**.
- Best box ka **index** rakhna, sirf ginti nahi, hi hume mark deta hai.

### Aam galtiyan

- `>=` lagana, jo tie par sabse bada mark deta hai.
- Walk mark `1` se shuru karna, to box `0` kabhi jaancha nahi jaata.
- `100` boxes banana, to `cnt[100]` range ke bahar hai.
- Sabse badi ginti sahi print karna par mark galat, kyunki index save nahi kiya.

### Edge cases jo hamare tests jaanchte hain

Ek student, mark `0` winner, mark `100` winner, saare marks barabar, saare marks alag, teen marks ka tie, aise tie jahan bada mark input me pehle aata hai, aur `10^5` marks.

### Interview follow-ups

- "Agar tie par sabse bada mark jeetna chahiye?" Neeche ki taraf `>` ke saath chalo, ya upar ki taraf `>=` ke saath.
- "Aur **sabse kam** common mark jo kam se kam ek baar aaya?" Wahi walk, `0` wale boxes chhodo, aur sabse chhoti ginti rakho.

**Reflection naye idea ko purane se jodta hai: "sabse common" wahi running maximum hai jo tum jaante ho, bas ginti par.**
