## Samasya

**Dono children ka agla sabse achha cut dhoondho, jab sirf chhote child ke loans padhe ja sakte hain.**

```text
Input                 Output
1                     12.500000 0 0
2 2 3 0 1             25.000000 0 0
7 3 3 -2 1 1 -6 2 2
-2 2 2 -1 2 2 2 2 2
2 1 0 1
-3 1 2 1
```

Node ke feature 0 ke bin 0 mein slope sum 7 hai. Chhota child usmein se 2 laata hai, isliye bade ke paas 5 bachte hain. Isi tarah bin 2 -6 se -3 ho jaata hai. Phir bin 0 ke baad ka cut 5 ko -5 se alag karta hai.

## Samasya samjho

- Teeno sums har feature aur bin ke liye rakhe jaate hain.
- `low` loans ginta hai, bends nahi, aur dono taraf lagta hai.
- Khaali bin se do cuts ka gain barabar hota hai; chhota bin jeetta hai.

> **Note:** Do million loans wala node yahan sirf kuch hazaar loans padhkar sambhal jaata hai.

## Hal tak pahuncho

### Example 1: ek feature, teen bins

Node ke slopes 6, -1, -5, bends 3, 1, 2. Chhote child ke slopes bin 0 mein 2 aur bin 1 mein -1, bends 1 har ek. Bade ke liye bacha: 4, 0, -5, bends 2, 0, 2. Bin 0 ke baad ka cut 16/2 + 25/2 - 1/4 = 20.25 deta hai.

**Kyun ye example?** Isme ek bin ghatane se khaali ho jaata hai.

### Brute force

Table ek ek loan se bharo aur har cut ke liye dono taraf dobara jodo: table ke liye 200,000 se zyada dheeme steps aur cuts ke liye d guna B ka square.

### Optimal

Har cell ka number feature guna B plus bin rakho aur `bincount` se saare features ke slopes, bends aur ones ek saath jodo. Node ki table se ghatao. Har child mein bins par running sums saare cuts ka left hissa dete hain, aur right hissa total minus left hai.

## Code likho

Input padho, `two_best_cuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m d + d B) hai aur extra space O(m d) hai.

Aam galti: Sirf bin number se jodna. Tab har feature ka bin 3 ek hi cell mein gir jaata hai.

**Jo chhote child mein nahi hai wo bade mein hai, isliye chhote ko gino aur ghata do.**
