## Samasya

**Tay karo ki wahi transfer par naape do AUC ka farq apne shak ke saamne bada hai ya nahi.**

```text
Input         Output
1             0.750000 0.250000 0.500000 1.000000
4
42 20 31 10
31 10 20 42
1 1 0 0
```

AUC 0.75 aur 0.25 hain. Paired farq sirf sahi transfer mein phailte hain, `v` 0.25 hai, isliye `se` 0.5 aur z 1 hai.

## Samasya samjho

- Jagah batati hai ki ek transfer doosri taraf ke saamne kitna sahi rank hua.
- Dono taraf ke barabar scores aadhe gine jaate hain.
- Covariance isliye hai ki dono models ne wahi transfer dekhe.

> **Note:** Do ek jaise models wahi transfer par galti karte hain. Farq lene par wo galtiyan kat jaati hain, isliye chhota farq bhi asli ho sakta hai.

## Hal tak pahuncho

### Example 1: teen fraud

Teen fraud ki jagah A mein 0.9, 0.5, 0.7 aur B mein 0.8, 0.4, 0.6 hai. Akele har ek ka variance 0.04 hai. Farq 0.1, 0.1, 0.1 hain, variance 0. Formula bhi yahi kehta hai: 0.04 + 0.04 - 2 · 0.04 = 0.

**Kyun ye example?** Har model akele mein pakka nahi hai, phir bhi A har ek fraud par aage hai.

### Brute force

Har fraud ko har sahi transfer se milao. Dono 25,000 hon to ek model ke 625 million pairs hain.

### Optimal

Doosri taraf ko ek baar sort karo. Kam scores ki ginti ki ek search aur kam ya barabar ki doosri, dono ka sum aadhe wali ginti ka double hai, isliye jagah $k \log k$ steps mein milti hain. Phir variance ki ek baat lagao: farq ka variance dono variances ke sum minus covariance ka double hai. Isliye `v` frauds mein jagah A minus jagah B ka variance divided by $m$ hai, plus wahi sahi transfer mein divided by $n$.

## Code likho

Input padho, `compare_models` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) hai aur extra space O(k) hai.

Aam galti: Covariance chhod dena. Shak zyada bada aata hai, aur asli fayda kismat lagta hai.

**Wahi rows hon to pehle row dar row farq lo, phir uska phailaav.**
