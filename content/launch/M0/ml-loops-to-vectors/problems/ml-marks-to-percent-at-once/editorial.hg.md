## Samasya

**Har bachche ke marks ko percent mein badlo, sabme same bonus jodo, aur kisi ko 100 se upar mat jaane do.**

```text
Input      Output
2          100.000000 68.000000 38.000000
3 8        75.000000 0.000000
19 30 12
20 50 40
2 0
7.5 0
10 25
```

Case 1 mein bachchon ke 95, 60 aur 30 percent hain. Bonus 8 se ye 103, 68 aur 38 bante hain, aur pehla 100 par ruk jaata hai.

## Samasya samjho

- `got` aur `out_of` jagah ke hisaab se jude hain: same jagah matlab same bachcha.
- `bonus` ek hi number hai, aur wo percent mein judta hai, marks mein nahi.

> **Note:** Computer model din bhar yahi kaam karta hai: hazaaron numbers par wahi chhota step. Isliye poore array wale steps sabse pehle seekhne chahiye.

## Hal tak pahuncho

### Example 1: ek chhota craft test

Marks 8 aur 30, papers 10 aur 60 ke, bonus 25. Divide karne par 0.8 aur 0.5. 100 se guna karke 80 aur 50. 25 jodkar 105 aur 75. 100 par rokne ke baad jawab 100 aur 75 hai.

**Kyun ye example?** Ek bachcha limit paar karta hai aur doosra nahi, isliye dikhta hai ki aakhri step kab kaam karta hai aur kab number ko waise hi chhod deta hai.

### Brute force

Python loop ek-ek bachche ko leta hai. Jawab sahi hai, par Python ko 50,000 bachchon mein har ek ke liye har step dobara padhna padta hai.

### Optimal

Formula ek baar seedha arrays ke saath likho. Division barabar jagah walon ko jodta hai, akele numbers 100 aur `bonus` har jagah se milte hain, aur har value aur 100 mein se chhota jagah-jagah liya jaata hai. Array ki lambai kabhi nahi badalti, isliye bachcha `i` jagah `i` par hi rehta hai.

## Code likho

Input padho, `percent_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `min(percent, 100)` likhna. Python ka apna `min` poore array ke liye ek hi haan ya na maangta hai aur error dekar rukta hai. `np.minimum` jagah-jagah jawab deta hai.

**Ek bachche ka step likho, phir use poora array de do.**
