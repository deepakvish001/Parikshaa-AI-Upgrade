## Samasya

**Har penalty ke liye mean squared gap nikalo jab har trip ka guess uske bina seekhe weights se ho, aur sabse achhi penalty batao.**

```text
Input       Output
1           1.000000
2 1 2       2.020000 3.411250
1.00 1.00
2.00 3.00
1.00 4.00
```

Penalty 1 par gap -0.2 aur 2 hain, isliye error 2.02 hai. Penalty 4 weights ko zyada chhota karti hai aur doosra gap 2.6 ho jaata hai, isliye penalty 1 sabse achhi hai.

## Samasya samjho

- Trip bahar jaaye tab bhi penalty wahi rehti hai; trips ki ginti ke saath nahi ghatti.
- Khinchaav $H_{ii}$ 1 se kam hai kyunki penalty 0 se upar hai, isliye divide karna safe hai.
- Columns trips se zyada hon tab bhi chhoti factorisation kaafi hai.

> **Note:** Ye bilkul sahi jawab hai, andaaza nahi. Alag numbers wali trips zyada kheenchti hain, aur unka andar ka gap sabse zyada chhupata hai.

## Hal tak pahuncho

### Example 1: ek trip

Ek trip, x = 2, y = 5 aur penalty 1. Andar w = 10/5 = 2, guess 4 aur gap 1. Khinchaav 4/5 hai. Phir 1 / (1 - 0.8) = 5, yaani wahi gap jab kuch nahi seekha aur guess 0 hai.

**Kyun ye example?** Bahar ka jawab bina mehnat ke pata hai, isliye rule haath se check ho jaata hai.

### Brute force

Har trip aur har penalty ke liye dobara solve karo. Ye 50 equations ke 150,000 systems hain, aur har ek ki table bhi banani padti hai.

### Optimal

$\tilde{y}$ wo `y` hai jismein $y_i$ ki jagah bahar ka guess $g_i$ rakha hai. Tab us trip ka koi kharch nahi, isliye saari trips milkar wahi weights deti hain: $g_i = \hat{y}_i - H_{ii} y_i + H_{ii} g_i$. Gap ke liye solve karo: $y_i - g_i = (y_i - \hat{y}_i) / (1 - H_{ii})$. $X = U S V^\top$ se matrix $H = U D U^\top$ hai, aur sirf chhota diagonal $D$ penalty par depend karta hai. Do matrix products se saare guess aur saare khinchaav mil jaate hain.

## Code likho

Input padho, `outside_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n p min(n, p) + m n min(n, p)) hai aur extra space O(n p + n m) hai.

Aam galti: Mean khinchaav se divide karna. Saari trips ek jaisi hon to ye paas aata hai, par ek alag trip ho to galat hai.

**Ek baar factorise karo, phir har trip ka apna khinchaav bata deta hai ki wo kya chhupa rahi hai.**
