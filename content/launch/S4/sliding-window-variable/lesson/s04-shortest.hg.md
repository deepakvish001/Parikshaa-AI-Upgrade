"Sabse chhota achha stretch" ke liye logic ulat jaata hai. Ek achhi window ke andar ek chhoti achhi window ho sakti hai. Isliye **jab tak rule sahi hai** tab tak sikodo, aur answer `while` ke **andar** likho, har removal se pehle:

```text
for r = 0 to n - 1:
    add a[r]
    while the window is good:
        best = min(best, r - l + 1)
        remove a[l], l = l + 1
```

Ananya Pune me cycle chalati hai aur har din ke km likhti hai: `12 5 20 3 8 25 6 10 4 18`. Lagaatar dinon ka sabse chhota run kaunsa hai jisme kam se kam S km hon?

**Worked example 2** 3 goals aazmaata hai. S = 40 ke liye jawab 3 din hai, din 6 se 8: 25 + 6 + 10 = 41. S = 50 ke liye 4 din, din 3 se 6: 20 + 3 + 8 + 25 = 56. S = 200 ke liye koi run kaafi nahi, kyunki saare 10 din milkar sirf 111 hain. Program 0 print karta hai, kyunki `best` apni shuru ki value, `INT_MAX`, par hi raha.

`best` ko har asli jawab se badi value par shuru karo, jaise `INT_MAX` ya n + 1, aur aakhir me use "none" ya 0 me badlo. 0 se shuru karna bug hai: `min(0, len)` hamesha 0 hai.

> **Note:** "Longest" tab sikudta hai jab window buri ho, aur `while` ke baad jaanchta hai. "Shortest" tab sikudta hai jab window achhi ho, aur andar jaanchta hai. Inhe mila dena yahan sabse aam bug hai.
