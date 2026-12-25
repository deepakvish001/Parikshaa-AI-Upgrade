## Samasya

**Sabse kam raatein batao jinme saare bore barabar ho jaayein, jab har raat theek k boron me ek kilo judta hai.**

```text
Input               Output
9 7                 9
3 5 3 6 3 5 3 5 3
```

Total 36 hai. Final wazan 8, 9 aur 10 ko 36, 45 aur 54 extra kilo chahiye, aur inme se koi 7 se divide nahi hota. Final wazan 11 ko 63 extra kilo chahiye, yaani 7-7 ki 9 raatein.

## Samasya samjho

- `a[i]` abhi bora `i` ka wazan hai.
- Har raat `k` boron ko theek ek-ek kilo milta hai, aur ek bore ko ek raat me do kilo nahi mil sakte.
- Jawab raaton ki ginti hai, kilo ki nahi.

> **Note:** Abhi bore mat chuno. Pehle ye dhoondo ki kaunsa final wazan mumkin bhi hai.

## Hal tak pahuncho

### Example 1: teen me se ek halka bora

Wazan 1, 4, 4 aur k = 2 lo. Total 9 hai. T = 4 par extra 3 hai, jo odd hai. T = 5 par extra 6 hai, yaani 3 raatein, par halke bore ko 4 kilo chahiye. T = 7 par extra 12 hai, yaani 6 raatein, aur halke bore ko 6 chahiye. To jawab 6 hai.

**Kyun ye example?** Isse dikhta hai ki total theek se divide ho kar bhi fail ho sakta hai, kyunki ek halke bore ko bahut zyada raatein chahiye.

### Brute force

Raat dar raat k boron ka har chunav try karo aur dekhe hue patterns yaad rakho. Ye sahi hai, par 100000 boron ke liye chunav bahut zyada hain.

### Optimal

Maano final wazan T hai aur raatein t. Total se `t*k = n*T - sum` milta hai. Ek bore ko ek raat me zyada se zyada ek kilo milta hai, to `T - min ≤ t`, aur `T ≥ max`. Ye rules kaafi bhi hain: har raat ke k kilo un boron ko do jinhe sabse zyada chahiye. Doosra rule `T*(n-k) ≥ sum - k*min` ban jaata hai. Sabse chhoti allowed T se shuru karke k values try karo, kyunki `n*T` ka k se remainder k steps ke baad repeat hota hai. Agar n aur k barabar hain to farq kabhi nahi badalte.

## Code likho

Input padho, `fewestNights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equal-sacks-fixed-handful-nigh-run]]

Time complexity O(n + k) hai aur extra space O(n) hai.

Aam galti: Sabse bade wazan ko hi final wazan maan lena. Aksar T usse upar hona padta hai.

**Pehle total gino, phir check karo ki kisi ek cheez ko uplabdh baari se zyada baari na chahiye.**
