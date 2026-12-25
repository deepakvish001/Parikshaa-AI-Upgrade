## Samasya

**k instruments par n lambai ke words gino jahan p instruments sam aur q vishham baar aayein.**

```text
Input     Output
3 2 1 1   4
```

Pehla instrument 3 me se 0 ya 2 beats leta hai aur doosra baaki, to 1 + 3 = 4 jingles bante hain.

## Samasya samjho

- Har beat par ek instrument hai, to jingle `n` lambai ka word hai.
- Sam me zero bhi aata hai; vishham ke liye kam se kam ek beat chahiye.
- Free instruments par koi shart nahi.

> **Note:** n bahut bada hai, to beats par koi table nahi ban sakti.

## Hal tak pahuncho

### Example 1: ek sam instrument, ek free

n = 2, k = 2, p = 1 aur q = 0 lo. Formula (2 ki power 2) ka aadha aur 0 ki power 2 ka aadha hai, yaani 2. Ye jingles 11 aur 22 hain.

**Kyun ye example?** Isse dikhta hai ki ek instrument ke do signs vishham words ko kaise kaat dete hain.

### Brute force

Saare k^n words banao aur parity check karo. n 10^18 ke paas ho to ye shuru bhi nahi ho sakta.

### Optimal

Jab kram matter kare to exponential generating functions guna karte hain. Free instrument e^x deta hai, sam wala (e^x + e^-x)/2, vishham wala (e^x - e^-x)/2. Product me j brackets chuno jo e^-x dete hain. Tab exponent k - 2j hai, aur x^n ke coefficient ka n! guna (k - 2j)^n hai. Sign aur tareekon ki ginti milkar (1+z)^p (1-z)^q me z^j ka coefficient banti hai. Us product ka derivative lene par (j+1)c[j+1] = (p-q)c[j] - (p+q-j+1)c[j-1] milta hai. To saare coefficients linear time me aate hain. Aakhir me 2 ki power -(p+q) se guna karo.

## Code likho

Input padho, `countJingles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-jingle-even-odd-instru-run]]

Time complexity O((p + q) · log n) hai aur extra space O(p + q) hai.

Aam galti: base zero hone par bhi exponent ko 1000000006 se reduce karna. Positive power me zero, zero hi rehta hai.

**Letters par parity ki shart e^-x ke aage sign ban jaati hai.**
