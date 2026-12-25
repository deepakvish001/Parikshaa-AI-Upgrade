## Samasya

**Ek raaste ki thickness 0 karo taaki saare pairs ke route ki sabse badi thickness ka sum sabse chhota ho.**

```text
Input   Output
5       41 3
5 1 9
1 2 1
2 3 8
3 4 1
```

Raasta 3 pehli baar camps {1, 2} ko camps {3, 4} se jodta hai, to chaar pairs ko 8 chahiye. Use saaf karne par unhe sirf 0 ya 1 chahiye, aur total 29 ghat kar 41 ho jaata hai.

## Samasya samjho

- Pair ki need sabse badi value hai, sum nahi.
- Raasta saaf karne se sirf wo pairs badalte hain jinka sabse bada raasta wahi tha.
- Jawab sabse chhota sum hai, phir sabse chhota raasta number.

> **Note:** Barabar thickness wale raaston ko kisi bhi order me jodo, bachat same rehti hai.

## Hal tak pahuncho

### Example 1: ek raaste se jude do groups

Group A aur group B ko raaste `e` se jodo. A ke camp `x` ki value `f(x)` hai, `e` ke A wale end tak ki sabse badi thickness. B ke camp `y` ki `g(y)`. Saaf karne se pehle pair ko `w_e` chahiye; baad me `max(f(x), g(y))`. Jin pairs ko `w_e` nahi chahiye tha, unka mota raasta waisa hi hai.

**Kyun ye example?** Isse dikhta hai ki har raasta akela judge ho sakta hai, sirf un do groups se jinhe wo pehli baar jodta hai.

### Brute force

Har raaste ke liye sum dobara nikaalo: `O(n^2 log n)`.

### Optimal

Raaste patle se mote jodo aur har join ko dono groups ke upar ek naya node banao. Kisi camp ke ancestors baaki sab camps tak ki values dete hain: jo camps ancestor `p` par pehli baar milte hain unki value `w_p` hai. To chhote group wale endpoint se us group ke node tak upar chalo; kul `O(n log n)`. Har value `z` ke liye doosre endpoint se sabse uncha ancestor `t` jump karke lo jiski thickness `z` tak ho: uske `size_t` camps `z` dete hain, baaki apni values, jo prefix sums ke farak se milti hain. Heavy chains jump ko tez banati hain.

## Code likho

Input padho, `bestClearing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clear-one-jungle-path-for-good-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: sabse mota raasta lena, ya bade side par upar chalna jo bahut deep ho sakta hai.

**Chhoti side par loop karo aur badi side se poochho.**
