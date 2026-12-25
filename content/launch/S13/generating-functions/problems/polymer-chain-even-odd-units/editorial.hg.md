## Samasya

**n units ki wo lines gino jinme har paired type even baar aur har single type odd baar laga ho.**

```text
Input     Output
3 1 2 1   6
```

Dono single types ek ek baar lagne hi hain. Teesri jagah par sirf free type aa sakta hai, aur 3 alag units ke 6 kram hain.

## Samasya samjho

- `n` 10^18 tak ho sakta hai, to chain ko ek ek jagah karke nahi bana sakte.
- `a`, `b` aur `c` sirf batate hain ki har group me kitne types hain.
- Jawab modulo 998244353 lena hai.

> **Note:** Units ka kram maayne rakhta hai, isliye `x^k` ko `k!` se bhaag dete hain.

## Hal tak pahuncho

### Example 1: ek single type aur ek free type

n = 2, a = 0, b = 1, c = 1 lo. Series ka product (e^x - e^-x)/2 guna e^x hai, yaani (e^(2x) - 1)/2. Jawab (2^2 - 0^2)/2 = 2 hai: chains SF aur FS hain.

**Kyun ye example?** Ye itna chhota hai ki sab likh sakte ho, aur isme ek base 0 bhi hai.

### Brute force

Types ko ek ek karke jodo aur har naye type ki jagah chuno. Har type par karib n² steps lagte hain, jo n = 10^18 par namumkin hai.

### Optimal

Teeno groups ki series (e^x + e^-x)/2, (e^x - e^-x)/2 aur e^x hain. y = e^(2x) rakho. Product (1 + y)^a (y - 1)^b guna e^((c - a - b)x) hai, bhaag 2^(a+b). To term y^j se (2j - a - b + c)^n milta hai. Do binomial rows ki ek convolution se coefficients nikaalo, phir powers jodo.

## Code likho

Input padho, `countChains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:polymer-chain-even-odd-units-run]]

Time complexity O(k log k + k log n), k = a + b hai aur extra space O(a + b) hai.

Aam galti: n ko modulo 998244352 karke 0^0 = 1 le lena. Base 0 ho to 0 hi aana chahiye, kyunki n kam se kam 1 hai.

**Exponentials ka product bahut badi length ko powers ke chhote sum me badal deta hai.**
