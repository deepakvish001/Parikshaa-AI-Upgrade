## Samasya

**Teen pins dhoondho jinki ring ke andar zyada se zyada `k` aur bahar zyada se zyada `n - 3 - k` pins hon.**

```text
Input   Output
7 2     1 3 5
4 0
7 6
7 4
0 1
5 7
2 6
6 6
```

Pins 1 aur 3 border par padosi hain. Pins 2 aur 7 unhe do sabse chaude angles se dekhte hain, phir pin 5 aata hai. Isliye 1, 3, 5 wali ring ke andar 2 aur 7 hain.

## Samasya samjho

- Ring par ke pins kisi taraf nahi gine jaate.
- Kai jawab sahi ho sakte hain.
- Vaade ki wajah se kisi border edge par teesra pin nahi hota.

> **Note:** Ring ka centre board se bahut door ho sakta hai.

## Hal tak pahuncho

### Example 1: ek chapta triangle aur do pins

Maano A = (0, 0) aur B = (10, 0), aur pins (5, 1), (5, 5) aur (5, 20) hain. Wo AB ko karib 157, 90 aur 28 degrees ke angle se dekhte hain. k = 1 ke liye doosra pin (5, 5) lo. A, B aur (5, 5) wali ring ke andar (5, 1) hai aur bahar (5, 20).

**Kyun ye example?** Jab saare pins AB ke ek taraf hon, to angles ka kram wahi hai jisme badhti ring pins ko leti hai.

### Brute force

Har teen pins par poori ginti n^4 steps hai. Ek tay edge ke har teesre pin par ek ginti bhi 2.5 billion hai.

### Optimal

Ek extreme jodi lo: bahari border ka edge AB. Baaki saare pins ek taraf hain. Us taraf A, B, Q wali ring par ke pins AB ko ek hi angle se dekhte hain, andar ke pins chaude angle se, bahar ke patle angle se. To angle se sort karo aur jagah `k + 1` wala lo. Barabar angle wale pins usi ring par hote hain aur kuch nahi bigaadte. Angles ko cotangent se compare karo, yaani dot product bata cross product.

## Code likho

Input padho, `threePins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rubber-ring-on-three-pins-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: koi bhi do pins se shuru karna. Line ke doosri taraf angle ka niyam ulta ho jaata hai.

**Extreme cheez se shuru karo: border par do taraf wala sawaal ek taraf ka reh jaata hai.**
