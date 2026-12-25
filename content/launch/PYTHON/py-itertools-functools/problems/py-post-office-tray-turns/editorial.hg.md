## Samasya

**Har tray se baari baari ek letter lekar jo order banta hai, uske diye hue hisse mein kaunse letters hain?**

```text
Input        Output
3 0 5        11 21 31 12 22
2 11 12
3 21 22 23
2 31 32
```

Pehla round 11, 21 aur 31 deta hai, doosra 12, 22 aur 32, teesra sirf 23. Hissa shuru se hai aur usme paanch letters hain.

## Samasya samjho

- Har tray ek iterator hai: na uska `len` hai, na index, aur use ek hi baar padh sakte ho.
- `skip` jude hue order ke letters ginta hai, rounds nahi.
- Code `0` ek asli letter hai.

> **Note:** `islice` ko diya doosra number batata hai ki kahan rukna hai, kitne lene hain ye nahi.

## Hal tak pahuncho

### Example 1: alag lambai wali trays

Trays lo `4`, phir `0 6 7`. Rounds hain `(4, 0)`, `(None, 6)` aur `(None, 7)`. Seedha karne par `4 0 None 6 None 7` milta hai. Sirf `None` hatane par `4 0 6 7`. `skip = 1` aur `take = 2` par answer `0 6` hai.

**Kyun ye example?** isme chhoti tray ka gap bhi dikhta hai aur code zero wala letter bhi.

### Brute force

Saari trays ko lists mein padho, phir row 0, 1, 2 aur aage har utni lambi tray se uthao, aur result ko slice karo. Sahi hai, par do letters chahiye hon tab bhi poora order banata hai.

### Optimal

Rounds wahi hain jo `zip_longest(*trays)` deta hai: ye sabse lambi tray ke khatam hone tak chalta hai aur khatam ho chuki tray ki jagah `None` rakhta hai. `chain.from_iterable` rounds ki stream ko bina list banaye codes ki stream banata hai. Ek generator `None` wale gaps hata deta hai, aur `islice(order, skip, skip + take)` `skip` letters paar karke `take` aur ke baad ruk jaata hai.

## Code likho

Input padho, `round_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k * longest) hai aur extra space O(k) hai.

Aam galti: gaps hatane ke liye `if code` likhna. Isse code `0` bhi hat jaata hai.

**Rounds zip_longest se, ek stream chain se, aur hissa islice se.**
