## Samasya

**Har vyakti ke ginne ke tareeke se kaunsa string method milta hai?**

```text
Input      Output
dalroti    [dal]
2          [roti]
back 0 3
swap 7 3
```

`dalroti` par cook ka `0 3` deta hai `dal`. Manager ka `7 3` ban jaata hai `3 7` aur deta hai `roti`.

## Samasya samjho

- Wahi do numbers do alag tukde de sakte hain.
- Length se bada number dono tareekon mein safe hai; koi method error nahi deta.

> **Note:** end wali position kabhi tukde mein nahi aati.

## Hal tak pahuncho

### Example 1: ek request do baar

`kheer` lo aur numbers `-3` aur `5`. Cook ka tareeka `-3` ko position 2 banata hai aur `eer` leta hai. Manager ka tareeka `-3` ko `0` banata hai aur poora `kheer` leta hai.

**Kyun ye example?** dono methods ko alag karne ke liye ek negative number kaafi hai.

### Brute force

Rules khud likho: negative numbers mein length jodo ya unhe zero karo, dono ko length tak seemit rakho, zaroorat par badlo, aur loop mein characters jodo. Achhi practice hai par lambi, aur ek bhoola hua rule ise tod deta hai.

### Optimal

Dono tareeke language mein pehle se hain. `slice(start, end)` negative numbers ko ant se ginta hai aur start end se pehle na ho to khaali string deta hai. `substring(start, end)` negative numbers ko `0` karta hai aur start bada ho to sire badal deta hai. Isliye `way` dekh kar chuno. Dono nayi string dete hain aur `text` waisa hi rehta hai.

## Code likho

Input padho, `cutStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * length) hai aur extra space O(length) hai.

Aam galti: dono ke liye ek hi method lagana kyunki aam positive numbers par dono same jawab dete hain.

**Ant se ginna ho to `slice` lo; yaad rakho ki `substring` sire badal deta hai.**
