## Samasya

**Grey photo ko ghanti jaise weights aur mirror wale border ke saath blur karo, phir saaf photo ke saath milao.**

```text
Input          Output
2              21.290154 78.709846 21.290154
1 3 0.5 1.00   60.000000 60.000000
0 100 0        60.000000 60.000000
2 2 1.0 0.50
60 60
60 60
```

Beech ka chamakta pixel apne 100 mein se 78.71 rakhta hai, aur har side ko 21.29 milta hai, kyunki mirror chamakta pixel uske dono taraf dikhata hai.

## Samasya samjho

- `sigma` ghanti ki chaudai tay karta hai aur pahunch `r` bhi.
- Weights ko unke apne sum se divide kiya jaata hai.
- `s` batata hai blur kitna lagega; 0 par wahi photo milti hai.

> **Note:** Kai libraries do tarah ke mirror deti hain. Ek border pixel ko dohrata hai aur doosra, jo yahan hai, nahi dohrata. Farq sirf border ke paas aata hai, isliye aasani se chhoot jaata hai.

## Hal tak pahuncho

### Example 1: mirror ke saath chhoti row

Row 10, 20, 40 aur weights 0.25, 0.5, 0.25 lo. Pehla pixel 20, 10, 20 dekhta hai: 15. Beech wala 10, 20, 40 dekhta hai: 22.5. Aakhri 20, 40, 20 dekhta hai: 30.

**Kyun ye example?** Dono sire mirror lagate hain, aur koi bhi apna border pixel nahi dohrata.

### Brute force

Har pixel padosiyon ka poora square jodta hai. `r = 30` par ek pixel ke 3721 guna hain, sabse badi photo ke liye 200 million se zyada.

### Optimal

Weight row ka hissa guna column ka hissa hai, isliye double sum toot jaata hai. Har column ko 61 weights se blur karo, phir us result ko rows ki disha mein: ek pixel par 122 guna. NumPy mein poori photo ko `k` jagah khiskao, ek weight se guna karo aur jodo, har `k` ke liye baari baari.

## Code likho

Input padho, `soft_focus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · W · r) hai aur extra space O(H · W) hai.

Aam galti: $\sigma\sqrt{2\pi}$ se divide karna. Wo smooth curve ka area hai, kuch weights ka sum nahi; chhote sigma par safed deewar grey ho jaati hai ya 255 ke paar chali jaati hai.

**Weights ka sum 1 karo, aur unhe ek baar mein ek axis par kharch karo.**
