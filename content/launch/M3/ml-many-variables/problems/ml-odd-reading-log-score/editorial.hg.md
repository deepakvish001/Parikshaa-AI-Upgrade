## Samasya

**Har subah ko uski density ka natural log do, us Gaussian ke neeche jiska mean aur covariance pata hai, 150 readings tak.**

```text
Input       Output
1           -2.720517 -3.387183
2 2
10.0 20.0
2.0 1.0
1.0 2.0
11.0 21.0
11.0 19.0
```

Dono subah mean se barabar door hain, par readings aam taur par saath chalti hain. Isliye (11, 21) kam ajeeb hai aur (11, 19) zyada.

## Samasya samjho

- `cov` mein variance aur covariance hain, standard deviation nahi.
- Determinant wala hissa har subah ke liye same hai.
- Score 0 se upar ho sakta hai: density koi chance nahi hai.

> **Note:** ML mein har jagah products ki jagah logs ke sum aate hain, isi wajah se jo yahan hai.

## Hal tak pahuncho

### Example 1: do readings jo judi nahi hain

Variance 4 aur 9, gap (2, 3). Factor ke diagonal par 2 aur 3 hain, isliye z = (1, 1) aur squares ka sum 2 hai. Determinant ka log 2·(log 2 + log 3) = 3.583519 hai. Score hai -(3.675754 + 3.583519 + 2)/2 = -4.629637.

**Kyun ye example?** Har hissa haath se jaancha ja sakta hai, aur z gap ko uske phailaav ki unit mein dikhata hai.

### Brute force

Har subah ke liye matrix ka inverse ya determinants dobara nikalo: lagbhag $n d^3$ steps. 150 readings ka saada determinant float ki range se bahar bhi chala jaata hai.

### Optimal

Log formula ko teen terms mein badal deta hai: $d \log 2\pi$, determinant ka log, aur exponent wala term, sab guna $-1/2$. $\Sigma = L L^\top$ ek baar todo. Determinant ka log $\log L_{ii}$ ke sum ka do guna hai. Exponent $\|z\|^2$ hai jahan $L z = x - \mu$, kyunki $\Sigma^{-1} = L^{-\top} L^{-1}$. Ek hi solve saari subahon ke liye kaafi hai.

## Code likho

Input padho, `log_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^3 + n d^2) hai aur extra space O(d^2 + n d) hai.

Aam galti: Pehle determinant nikalna aur phir log lena. Variance 0.001 ke paas aur 150 readings hon to determinant 0 aata hai aur score infinite ho jaata hai.

**Log kaagaz par lo, phir jiska log liya use kabhi compute mat karo.**
