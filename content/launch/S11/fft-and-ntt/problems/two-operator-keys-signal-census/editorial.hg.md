## Samasya

**Har value r ke liye operators ke wo pairs gino jinki keys ka product modulo P, r hai.**

```text
Input     Output
7 4       3 0 1 0 0 0 2
0 2 3 3
```

P = 7 aur keys 0, 2, 3, 3: zero se 3 pairs, signal 6 ke 2 pairs aur signal 2 ka 1 pair.

## Samasya samjho

- `a[i]` ek operator ki key hai, aur same keys alag operators ki hain.
- Output me 0 se P−1 tak har value ki ek ginti hai.
- Sirf gintiyaan modulo 998244353 hoti hain.

> **Note:** Convolution indices ko jodta hai, par yahan keys multiply hoti hain.

## Hal tak pahuncho

### Example 1: modulo 5 me 2 ki powers

Modulo 5 me 2 ki powers 1, 2, 4, 3 hain. To keys 2 aur 3 ke exponents 1 aur 3 hain. Unka jod 4, modulo 4 me 0 ban jaata hai, aur 2^0 = 1. Sach me 2 · 3 = 6 = 1 mod 5.

**Kyun ye example?** Isse soch ka poora badlaav dikhta hai, exponent ko modna bhi.

### Brute force

Har pair try karo. `n = 120000` par ye lagbhag 7 billion pairs hain. Same keys ko jodne par bhi lagbhag ek billion value pairs bachte hain.

### Optimal

Prime ka ek primitive root g hota hai: uski powers g^0, ..., g^(P−2) hi saari non-zero values hain. Key g^e wale operators ki ginti index e par rakho. Is array ko khud se multiply karne par exponents ke jod ke hisaab se ordered choices gin jaati hain. Exponents modulo P−1 chalte hain, isliye upar wala hissa neeche wale me jodo. Ek hi operator do baar chuna gaya ho to hatao: har signal ke liye wo keys v gino jinka v² wahi hai. Bachi ginti har pair ko do baar ginti hai, to 2 ke inverse se multiply karo. Signal 0 seedha milta hai: z zero keys se z(z−1)/2 + z(n−z) pairs.

## Code likho

Input padho, `signalCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-operator-keys-signal-censu-run]]

Time complexity O(P log P + n) hai aur extra space O(P) hai.

Aam galti: integer division se aadha karna. Ginti modulus paar kar chuki ho sakti hai, isliye sirf 2 ka modular inverse sahi hai.

**Jab values prime modulo me multiply hon, to unke logarithms jud jaate hain, aur jodna hi convolution karta hai.**
