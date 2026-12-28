## Samasya

**Diye gaye weights se colour photo ko grey banao, aur grey photo ko waise hi rehne do.**

```text
Input                  Output
2                      119.0000 166.7500
1 2 3                  12.0000 200.0000
0.2500 0.6500 0.1000   0.0000 77.0000
200 100 40 0 255 10
2 2 1
0.2500 0.6500 0.1000
12 200
0 77
```

Pixel (200, 100, 40) weights 0.25, 0.65 aur 0.1 ke saath 50 + 65 + 4 = 119 deta hai. Case 2 ki grey photo bina badle wapas aati hai.

## Samasya samjho

- Order red, green, blue hai, pixels mein bhi aur weights mein bhi.
- Result mein do axes hain: channel wala axis chala gaya.
- Kuch bhi round nahi hota, isliye result float array hona chahiye.

> **Note:** Weights ka sum 1 hai. Isliye jis pixel ke teeno numbers barabar hain uski value wahi rehti hai, aur safed safed rehta hai.

## Hal tak pahuncho

### Example 1: patte ka ek pixel

Pixel (50, 150, 100) aur weights 0.2, 0.7, 0.1 lo. Red se 10, green se 105, blue se 10. Grey value 125 hai. Seedha mean 100 hota, jo hare patte ke liye bahut gehra hai.

**Kyun ye example?** Isse dikhta hai ki seedha mean weighted value se kitna door ho sakta hai.

### Brute force

Pixels par do loops aur har ek mein teen products. Ye sahi hai, par NumPy yahi kaam saare pixels ke liye ek step mein kar sakta hai.

### Optimal

Sum aakhri axis par chalta hai, aur uski length 3 hai, weights jitni hi. Photo ka weights ke saath matrix product ye har pixel ke liye ek saath karta hai: shape `(H, W, 3)` guna shape `(3,)` se `(H, W)` milta hai. Teen weighted sheets ko khud jodna bhi utna hi achha hai. Pehle axes ki ginti dekho, kyunki grey photo mein jodne ke liye channel axis hota hi nahi.

## Code likho

Input padho, `grey_copy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(HW) hai aur extra space O(HW) hai.

Aam galti: Axes ki ginti ki jagah aakhri length dekhna. 3 columns wali grey photo bhi 3 par khatam hoti hai, aur uski rows colours samajh kar mila di jaayengi.

**Grey channel axis par weighted sum hai, aur wo axis gayab ho jaata hai.**
