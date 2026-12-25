## Samasya

**Har patient ko sirf sabse nayi check se dekhte hue, doctor kisko visit kare?**

```text
Input         Output
1             bala:9
3 1
asha in 4
bala in 9
chetan in 2
```

Har patient ek hi baar aata hai, to kuch replace nahi hota; `k = 1` par sirf score 9 kaafi bada hai.

## Samasya samjho

- Sabse nayi row status aur score dono tay karti hai.
- `k` alag scores ginta hai, isliye `k` se zyada patients aa sakte hain.
- Barabar score wale name se lagte hain.

> **Note:** purani `in` row kabhi us patient ko wapas nahi la sakti jo ab `out` hai.

## Hal tak pahuncho

### Example 1: patient jo theek hua

Rows: kiran in 80, leela in 60, kiran in 20, mani in 60, aur `k = 1`. Kiran ki sabse nayi row 20 kehti hai. Ginne wale scores 60, 20 aur 60 hain, to sabse bada 60 hai. List mein leela aur phir mani, name ke order mein.

**Kyun ye example?** purani rows na hatate to 80 ki wajah se kiran sabse upar hota.

### Brute force

Name se sabse naye status aur score ka dictionary rakho. In wale names lo, `k` sabse bade alag scores nikalo, un scores wale patients chuno aur sort karo. Ye sahi hai, par kai chhote loops aur sets lagte hain.

### Optimal

Is order mein chaar steps. `drop_duplicates("name", keep="last")` abhi ki haalat chhodta hai. Mask `in` rows rakhta hai. `rank(method="dense", ascending=False)` alag scores ko bina gap number deta hai, isliye `<= k` bilkul chahiye wale rakhta hai. Do keys aur do directions wala `sort_values` order deta hai.

## Code likho

Input padho, `round_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: purani rows hatane se pehle `status` par filter karna, ya `nlargest(k)` lagana, jo scores ki jagah patients ginta hai.

**Pehle pata karo abhi kya sach hai, phir usse sawaal poochho.**
