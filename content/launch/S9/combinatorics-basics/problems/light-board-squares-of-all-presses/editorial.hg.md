## Samasya

**Switches ke saare sets ki readings ke squares jodo.**

```text
Input   Output
2       14
1 2
```

Switches 1 aur 2 ke sets khaali, {1}, {2} aur dono hain, readings 0, 1, 2, 3. Squares ka jod 14 hai.

## Samasya samjho

- Reading dabaaye hue switches ki wirings ka XOR hai.
- Saare `2^n` sets gine jaate hain, khaali set bhi.
- Sirf 30 bulbs maayne rakhte hain, to zyada se zyada 900 jodiyan hain.

> **Note:** Jise koi switch nahi chhoota wo bulb kabhi nahi jalta.

## Hal tak pahuncho

### Example 1: do bulb jo hamesha saath chalte hain

3 switches lo, sab bulb 0 aur 1 se jude. Reading 3 hoti hai jab odd switches dabein, jo 8 me se 4 sets me hota hai. Jod 4·9 = 36. Bulb 0 aur 1 saath 4 sets me jalte hain, 2 me nahi.

**Kyun ye example?** Isse wo case dikhta hai jahan do bulb independent nahi hote.

### Brute force

Saare `2^n` sets aazmao. 80000 switches me ye namumkin hai.

### Optimal

Reading ko jale bulbs ke `2^b` ka jod likho. Uska square jale bulbs ki ordered jodiyon par `2^(b+c)` ka jod hai. To har jodi ke liye wo sets gino jahan dono jale hon. Ek juda hua bulb aadhe sets me jalta hai. Do bulbs ke liye dekho ki har switch kise chhoota hai. Agar har switch dono ko ya kisi ko nahi, to wo judwa hain aur `2^(n-1)` sets me saath jalte hain. Warna chaaron on/off haalat barabar baar aate hain, to `2^(n-2)`. Har bulb ke liye use rakhne wali wirings ka AND aur na rakhne walon ka OR rakho.

## Code likho

Input padho, `sumSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:light-board-squares-of-all-pre-run]]

Time complexity O(30·n + 900) hai aur extra space O(1) hai.

Aam galti: har do alag bulbs ke liye chauthai lena.

**Square bits ki jodiyan banata hai, aur jodiyan independent hoti hain jab tak ek doosre ki copy na hon.**
