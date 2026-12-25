## Samasya

**Har sawaal ke liye counter x se jagah y tak pahunchne ke expected din nikalo.**

```text
Input     Output
4 3       9
100 0 1   6
50 50 2   1
50 0 1
100 0 1
1 5
3 5
1 2
```

Chaar counters average 1, 2, 5 aur 1 din lete hain. Sawaal x se y - 1 tak ke kharch jodta hai.

## Samasya samjho

- `f[i]` aur `s[i]` percent hain; baaki wapas bhejne ka chance hai.
- Wapas bhejna `b[i]` par hota hai, aage kabhi nahi.
- Har koshish me ek din jaata hai, "kal aana" wale din me bhi.

> **Note:** Asli value bahut badi ho sakti hai, isliye prime ke modulo me print karte hain. f percent se divide karna inverse se multiply karna hai.

## Hal tak pahuncho

### Example 1: do counters aur ek wapsi

Counter 1 par f = 50 hai, warna wahin rukna, to T1 = 2. Counter 2 par f = 50 hai, warna wapas 1 par. Tab T2 = 1 + 0.5 · (2 + T2), to T2 = 4. Counter 1 se ant tak 6 din lagte hain.

**Kyun ye example?** Isse dikhta hai ki girne par pehle lautne ka kharch lagta hai, phir wahi counter dobara.

### Brute force

Har sawaal ke liye har counter ki ek equation likho aur saath solve karo. 30000 counters ke liye ye bahut slow hai.

### Optimal

File koi counter chhod nahi sakti, to x se y ka matlab hai x+1, x+2, ..., y tak baari se pahunchna. Linearity se expected din jud jaate hain: T(x) + ... + T(y-1). Counter i par ek din dekho. Wo 1 to lagta hi hai. s chance se phir T chahiye. g chance se b par jaate hain, lautne me S[i-1] - S[b-1] din, phir T. To T = 1 + s T + g (S[i-1] - S[b-1] + T), yaani f T = 1 + g (S[i-1] - S[b-1]). Prefix sums S se har counter O(1) aur har sawaal ek ghatana hai.

## Code likho

Input padho, `counterDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hospital-file-counters-w-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki girne ke baad poora T(i) dobara chahiye.

**Ek naya step paane ka time naam do; uski equation me sirf pehle se pata steps aate hain.**
