## Samasya

**Har gap apni window me ho aise naye minutes chuno jinka total badlaav kharcha sabse kam ho.**

```text
Input    Output
4        13
10 1 1
6 2 2
9 1 1
20 1 3
2 4
1 2
3 5
```

Setting 8, 10, 11, 16 ka kharcha 2 + 8 + 2 + 4 = 16 hai, par 5, 7, 9, 14 ka sirf 5 + 2 + 0 + 6 = 13 hai.

## Samasya samjho

- `p_i` ek minute pehle ka daam hai, `q_i` ek minute baad ka.
- Window sirf naye minutes ke liye hai.
- Naye minutes koi bhi whole numbers ho sakte hain.

> **Note:** Ek lock ho to jawab 0 hai. Kharcha 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do locks

Purane minutes 0 aur 10, pehle ke daam 1 aur 1, doosre ke 3 aur 3, window 0 se 4. Pehle lock ko baad me karna sasta hai, to 6 aur 10 rakho: kharcha 6.

**Kyun ye example?** Isse dikhta hai ki baad wala lock aane par pehle ka choice badalna padta hai.

### Brute force

Har lock ke liye har minute aur har gap try karo. Minutes lakhon tak hain, to ye bahut slow hai.

### Optimal

f(x) sabse kam kharcha maano jab aakhri lock x par ho. Ye convex aur piecewise linear hai. Agle lock ke liye g(x) x-b se x-a ke beech f(y) ka minimum hai: minimum ke left wala hissa a se aur right wala b se aage khiskta hai. Phir `p·max(0, t-x) + q·max(0, x-t)` jodo. Minimum ke left ke slope changes max-heap me aur baaki min-heap me rakho, har ek ka weight aur har heap ka ek lazy shift. q jodna: jab tak sabse bada left point t se upar ho, uska q tak weight right me le jao, weight guna distance jawab me jodo, aur utna weight left me t par rakho. p jodna iska mirror hai.

## Code likho

Input padho, `leastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:retiming-the-vault-time-locks-run]]

Time complexity O(n · c · log n), c = 100 is the largest price hai aur extra space O(n · c) hai.

Aam galti: daam weight se chhota hone par bhi poora breakpoint hata dena.

**Padosiyon ki window convex cost ke flat bottom ko bas lamba karti hai.**
