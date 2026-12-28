## Samasya

**Har layer ke liye gino ki wo kitna store karti hai aur ek photo ko kitne multiply-adds chahiye.**

```text
Input            Output
1                112 25920
3 20 12 4        0 0
conv 4 3 1 1 1   600 1800
pool 2 2         190 180
conv 6 5 2 0 0   902 27900 3 1
dense 10 1
```

Doosra convolution sabse zyada store karta hai, 600 numbers, par 27,900 steps mein se sirf 1,800 karta hai. Pehla 112 store karta hai aur 25,920 karta hai.

## Samasya samjho

- Convolution ke params photo ke size par depend nahi karte; uska work karta hai.
- Dense layer ke params depend karte hain, kyunki wo utni hi values padhti hai.
- Biases store hote hain par yahan work mein nahi gine jaate.

> **Note:** Isiliye networks ke ant mein poore map par pool hota hai: wo badi dense layer hata deta hai. Aur isiliye pehli layers, jinke maps bade hain, sasti banayi jaati hain.

## Hal tak pahuncho

### Example 1: ek layer, do photo sizes

4 channels par `conv 8 3 1 1 0` ke 8 · 4 · 9 = 288 weights hain. 10 by 10 photo par work 28,800 hai. 20 by 20 par 115,200, yaani chaar guna, usi 288 weights ke saath.

**Kyun ye example?** Side double karne se jagahein chaar guna hoti hain, aur store karne ko kuch naya nahi.

### Brute force

Har output jagah par jao aur wahan lage weights jodo. Asli photo mein ek product ke liye ye laakhon chakkar hain.

### Optimal

Shape (C, H, W) saath rakho. Convolution mein pehle nayi side nikalo, phir weights ko nayi jagahon se multiply karo. Pool sirf shape badalta hai. Dense layer C · H · W numbers padhti hai aur shape (out, 1, 1) chhodti hai, isliye agli dense layer ke liye alag case nahi chahiye.

## Code likho

Input padho, `network_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Work ke liye purani side lena. Stride 1 aur border ke saath dono barabar hain, isliye galti tab tak chhupi rehti hai jab tak stride 2 na aaye.

**Store kernel se, work kernel guna jagahon se.**
