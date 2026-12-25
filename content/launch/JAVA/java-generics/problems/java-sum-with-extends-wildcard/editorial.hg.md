## Samasya

**Ek method alag alag tarah ke numbers wali lists ko kaise jode?**

```text
Input          Output
3 20           30
I 3 15 30 -5   32
D 2 1 2        20
L 1 100        2
```

`cap` `20` ke saath entry `30` sirf `20` gini jaati hai, to pehla total `30` hai. Dozens `12` aur `24` hain, to doosra `32` hai, jo sabse bada hai.

## Samasya samjho

- `List<Integer>` `List<Number>` nahi hota, isliye parameter ko wildcard chahiye.
- List se padha har item `Number` ki tarah use ho sakta hai.
- Limit har entry par lagti hai, aur negative entries waisi hi rehti hain.

> **Note:** totals `int` ki had se bahut bade ho sakte hain.

## Hal tak pahuncho

### Example 1: do chhote registers

`cap` `4` lo. Register ek `9 2` hai, jo `4 + 2 = 6` gina jaata hai. Register do mein ek dozen aur minus ek dozen hai, entries `12` aur `-12`, gini `4 - 12 = -8`. Pehla register jeetta hai.

**Kyun ye example?** limit pehle total ko badalti hai aur dozen ki do mein se sirf ek entry ko.

### Brute force

Har comparison ke liye register ka total dobara nikalo. Answer sahi hai par wahi additions hazaar baar tak dohraye jaate hain.

### Optimal

Parameter `List<? extends Number>` declare karo. Usse `Number` items padh sakte ho, par usme add nahi kar sakte, kyunki asli type pata nahi. Har entry par `longValue()` call karo, usme aur `cap` mein se chhota lo, aur ek `long` mein jodo. `biggest` mein pehle total ko best maano aur sirf strictly bade par badlo, to tie mein pehle wala register rehta hai.

## Code likho

Input padho, `total` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S) hai aur extra space O(1) hai.

Aam galti: `intValue()` use karna, jo bade `long` ko chupchaap kaat deta hai aur ajeeb total deta hai.

**Jis list se sirf padhna ho wahan `? extends` likho.**
