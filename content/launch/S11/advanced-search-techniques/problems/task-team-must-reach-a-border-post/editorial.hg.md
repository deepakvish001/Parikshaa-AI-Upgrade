## Samasya

**Headquarters se judi team chuno jisme border post ho aur cases per officer sabse zyada ho.**

```text
Input   Output
3       10 3
1 2
9 0 1
1 1 1
```

Posts ek line me hain, to border tak pahunchne ke liye teeno chahiye: 3 officers par 10 cases.

## Samasya samjho

- Team upar ki taraf closed hai: chuni post apne boss ko saath laati hai.
- Border post ke neeche koi nahi.
- Jawab reduced fraction hai.

> **Note:** Rule kamzor posts ko team me zabardasti la sakta hai, to "jo help kare wahi lo" kaafi nahi.

## Hal tak pahuncho

### Example 1: neeche jaane ke do raaste

Kisi rate par root ki value +5 hai aur do leaf children ki -1 aur -4. Koi child help nahi karta, par ek lena padega. Majboor karne ka kharch 1 ya 4 hai, to best sum 4 hai.

**Kyun ye example?** Isse dikhta hai ki rule children me sabse chhoti penalty leta hai.

### Brute force

Posts ka har set try karo. Sets 2 ki power n se badhte hain.

### Optimal

Value `p/q` tab milti hai jab kisi team ka `sum(a*q - b*p) >= 0` ho. 0 se shuru karo, best team nikaalo, uski value lo aur dohrao. Ek test me post `n` se 1 tak ulta chalo, kyunki boss ka number chhota hai. `g` = post par rooted team ka best sum: apni value plus positive `g` wala har child. `h` = wo best sum jisme border post ho. Leaf ke liye `h = g`. Warna ek child ko apna `h` use karna hoga; kharch `max(0, g_c) - h_c` hai, aur sabse chhota kharch dete hain: `h = g - min kharch`.

## Code likho

Input padho, `bestTeam` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:task-team-must-reach-a-border-run]]

Time complexity O(n · I), I is the few rounds of the method hai aur extra space O(n) hai.

Aam galti: sabse bade `h` wale child ko force karna, sabse chhote kharch wale ko nahi.

**"Zaroor shamil karo" wala rule DP me ek extra number hai: sabse sasta forced child.**
