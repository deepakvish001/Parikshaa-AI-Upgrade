## Samasya

**Har doubt ka kharcha jodo, uski calls ke usage aur teen prices se.**

```text
Input
1
{"prices": {"small": {"input": 8000, "cached": 800, "output": 40000}, "big": {"input": 25000, "output": 125000}}, "calls": [{"doubt": "D1", "model": "small", "usage": {"input": 1000, "cached": 600, "output": 200}}, {"doubt": "D1", "model": "big", "usage": {"input": 1000, "output": 100}}, {"doubt": "D2", "model": "small", "usage": {"input": 500, "cached": null, "output": 50}}]}

Output
{"D1": {"cost": 49180000, "unmeasured": 0}, "D2": {"cost": 6000000, "unmeasured": 0}}
```

D1 ko do models par do calls lagi. Unka kharcha paise ke 11680000 aur 37500000 millionth hisse hai, milakar 49180000.

## Samasya samjho

- `cached` `input` ka hissa hai, uske upar se kuch alag nahi.
- Prices million tokens ke hain; million ko jod se bahar rakhne par har number poora rehta hai.
- Bina usage wali call wo paisa hai jo kisi ko dikhta nahi, isliye report batati hai ki aisi kitni hain.

> **Note:** Apne mahine ke total ko vendor ke invoice se milao. Tumhara kam ho to sabse pehle unmeasured calls dekho.

## Hal tak pahuncho

### Example 1: triangles ka ek doubt

Input 3000 jisme 2000 cached, output 100, prices 10, 1 aur 40. Naya input 1000 × 10 = 10000, cached 2000 × 1 = 2000, output 100 × 40 = 4000. Call 16000 ki padi.

**Kyun ye example?** Cached dher sabse bada hai aur phir bhi sabse sasta, isliye use alag rakhna zaroori hai.

### Brute force

Har doubt ke liye poora log dobara padho aur uske bill ki lines likho. Jawab sahi hai, par 300 doubts wale din log 300 baar padha jaayega.

### Optimal

Log par ek chakkar lagao. Pehle doubt ki row kholo, taaki wo har haal mein ho. Usage na ho to gino aur aage badho. Warna teeno guna row mein jodo.

## Code likho

Input padho, `doubt_costs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per case hai aur extra space O(d) hai.

Aam galti: `price.get("cached") or price["input"]` likhna. Ye safe lagta hai, par Python mein 0 false hota hai, isliye free cache ka poora bill lag jaata hai.

**Price list mein gayab aur zero do alag baatein hain, aur code ko unhe alag padhna chahiye.**
