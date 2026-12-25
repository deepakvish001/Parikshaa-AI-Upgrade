## Samasya

**Theek ek customer cancel karo taaki `0` se baaki sab tak ki ride sabse chhoti ho.**

```text
Input       Output
4           4
-2 5 1 -1
```

5 cancel karne par customers -2, -1 aur 1 par hain. Right side chhoti hai, to rider 1 tak jaata hai, wapas aata hai aur -2 tak jaata hai, yaani 4.

## Samasya samjho

- Sirf positions matter karti hain, input ka order nahi.
- Rider kisi bhi customer par khatam kar sakta hai, to aakhir me wapsi nahi hai.
- Ek position par do customers do orders hain; ek cancel karne par doosra bacha rehta hai.

> **Note:** Jis side par koi customer nahi, uski lambai 0 hai, negative kabhi nahi.

## Hal tak pahuncho

### Example 1: right side par do door wale customers

Positions -9, 10, 10 aur -1 lo. Ek 10 cancel karne par doosra bacha rehta hai, to ride 9 + 9 + 10 = 28 hi rehti hai. -9 cancel karne par -1 aur 10 bachte hain, aur ride 1 + 1 + 10 = 12 hai.

**Kyun ye example?** Sabse door customer right me hai, phir bhi best cancellation left me hai. Ye ye bhi dikhata hai ki same position ki copies matter karti hain.

### Brute force

`n` me se har cancellation try karo aur dono sides ke liye baaki sab customers scan karo. `10^5` customers par ye karib 10^10 steps hain.

### Optimal

Jin customers ke paas jaana hai wo `-L` se `R` tak ka segment banate hain, to ride `L + R + min(L, R)` hai. Jo customer kisi end par nahi, use cancel karne se `L` aur `R` nahi badalte. Isliye sirf sabse left ya sabse right customer cancel karne layak hai. Do sabse chhoti aur do sabse badi positions rakho, har side ko `0` par clamp karo, aur dono rides milao.

## Code likho

Input padho, `shortestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-cancels-one-order-road-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: kitchen se sabse door wale customer ko cancel karna. Wahi end hamesha sabse zyada bachat nahi deta.

**Jab sirf ends matter karte hain, to ek item hatane ke liye sirf ends try karo.**
