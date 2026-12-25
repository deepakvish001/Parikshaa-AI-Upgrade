## Samasya

**Wo item chuno jise hatane par row sabse zyada alag-alag sort hone wale blocks me kate.**

```text
Input         Output
6             4 3
2 1 9 3 4 5
```

Sample 1 me daam 9 chhote daamon ke aage baitha hai aur uske baad ka har cut rokta hai. Uske bina teen cuts sahi hain.

## Samasya samjho

- Theek ek item bikta hai, sorted row me se bhi.
- Tray sirf apne andar sort hoti hai.
- Barabar daam alag trays me ja sakte hain.

> **Note:** Cut tab sahi hai jab baayein ka sabse bada daam daayein ke sabse chhote se zyada na ho.

## Hal tak pahuncho

### Example 1: ek item jo akela cut rokta hai

1 4 2 5 lo. Item 2 ke baad ka cut galat hai, kyunki 4, 2 se bada hai. Baayein sirf sabse bade akele 4 ko bechna madad karta hai: 1 bachta hai jo 2 se chhota hai, par ye wahi gap hai jo item 1 ke baad wala cut hai. Daayein sirf 2 ko bechna madad karta hai.

**Kyun ye example?** Isse dikhta hai ki nayi row ka har gap ek hi baar ginna hai.

### Brute force

Har item baari-baari bechkar baaki ke sahi cuts gino. Ye O(n^2) hai, n = 80000 par lagbhag 6 billion steps.

### Optimal

Purani row ka ek cut lo aur poochho ki kaunsi bikri use sahi banati hai. Baayein ki bikri sirf baayein ka maximum badalti hai. Cut pehle se sahi ho to har baayein bikri use sahi rakhti hai. Warna sirf akele sabse bade item ko bechna madad karta hai, jab doosra sabse bada fit ho. Daayein bhi aise hi, sabse chhote ke saath. Cut ke theek baayein wala item bechne par wo pichhle cut me mil jaata hai, to use ek taraf chhodo, aur jiske baad kuch na bache wo cut nahi. Har cut ke liye range ya point difference array me jodo aur best position lo.

## Code likho

Input padho, `bestSale` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sell-one-item-then-sort-trays-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki do barabar sabse bade daam me se ek bechne par kuch nahi badalta.

**Jab har deletion poochhi jaye, to poochho ki har cut kin deletions me bachta hai.**
