## Samasya

**Alag size ke wheels wale counter me bahut bade number of presses jodo.**

```text
Input     Output
4         1 2 3 1
5 3 4 6
0 1 2 3
100
```

Carry 100 se shuru karo aur right se left chalo. Size 6 wala wheel 1 rakhta hai aur 17 aage deta hai, size 4 wala 3 rakhta hai aur 4 aage deta hai, phir 2 aur 1 aate hain.

## Samasya samjho

- `size[i]` batata hai wheel `i` kitni values dikha sakta hai.
- `k` me 20000 digits ho sakte hain, 64 bits se bahut aage.
- Sabse left wheel se nikla carry phenk diya jaata hai.

> **Note:** Wheels kisi number ke digits jaise chalte hain, bas har jagah ka apna base hai.

## Hal tak pahuncho

### Example 1: teen chhote wheels

Sizes 2, 3, 5 lo, sab 0 par, aur 23 presses. Right wheel 23 mod 5 = 3 rakhta hai aur 4 aage deta hai. Beech wala 4 mod 3 = 1 rakhta hai aur 1 aage deta hai. Left wala 1 rakhta hai. Wheels 1 1 3 dikhate hain.

**Kyun ye example?** Chhote numbers se haath se check kar sakte ho ki har jagah ko sirf apne right ka carry chahiye.

### Brute force

Har wheel ke liye carry ke decimal digits par ek-ek digit karke long division karo. Ye 10000 wheels guna 20000 digits, lagbhag 200 million slow steps hai.

### Optimal

Right se har wheel ke liye `total = now[i] + carry` lo. Wheel `total mod size[i]` dikhata hai aur naya carry `total / size[i]` hai. C++ aur C me carry ko 9 digits wale groups me rakho: jodna chhota loop hai, aur `10^9` tak ke size se divide karna 64 bits ke andar rehta hai. Java, Python aur JavaScript me big integer pehle se hai.

## Code likho

Input padho, `afterPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reservation-window-token-wheel-run]]

Time complexity O(n · d / 9) hai aur extra space O(n + d) hai.

Aam galti: `k` ko 64-bit number bana dena, ya aakhri carry kahin wapas jod dena.

**Big number ko chhote number se divide karna upar wale group se neeche tak ek pass hai.**
