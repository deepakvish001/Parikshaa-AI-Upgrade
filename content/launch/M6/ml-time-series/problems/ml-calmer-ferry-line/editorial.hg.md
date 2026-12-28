## Samasya

**Ginti ki ek series se do shaant lines banao aur naapo ki har line ab bhi kitna uchhalti hai.**

```text
Input         Output
1             10.000000 15.000000 40.000000 40.000000
4 2 0.5       10.000000 15.000000 37.500000 28.750000
10 20 60 20   10.000000 12.083333
```

Din 2 ki ginti 60 hai. Even line 20 aur 60 ka mean yaani 40 deti hai; fading line 15 se 60 ki taraf aadha raasta chal kar 37.5 par aati hai.

## Samasya samjho

- Shuru ke dinon ka tukda chhota hai, aur mean unhi dinon ka hai jo maujood hain.
- Fading line ko window nahi chahiye: uski pichhli value mein poora beeta hua samay hai.
- Wobble mein size liya jaata hai, isliye upar aur neeche ek doosre ko nahi kaatte.

> **Note:** Shaanti ki keemat hoti hai. Jo line kam hilti hai, wo asli badlaav bhi der se dekhti hai.

## Hal tak pahuncho

### Example 1: chai ki dukaan ke cup

Cups 40, 80, 40, window 3 aur alpha 0.25. Even line 40, 60, 53.333333 hai. Fading line 40, phir 40 mein 40 ka chauthai jodkar 50, phir 50 se 10 ka chauthai ghata kar 47.5 hai. Wobble 13.333333 aur 6.25 hain.

**Kyun ye example?** Window aakhri din tak poori nahi bharti, aur ek vyast din dikhata hai ki dono lines use kitna alag leti hain.

### Brute force

Har window ko phir se jodo. 30,000 din aur 30,000 ki window par ye lagbhag 450 million jod hain.

### Optimal

Running sums rakho. Din `t` ka tukda din `t` ke baad khatam hota hai aur `max(t + 1 - window, 0)` se shuru; ek ghataav se uska sum milta hai, aur uski lambai se divide karna hai. Fading line ke liye dinon par ek baar chalo aur sirf pichhli value rakho. Wobble absolute differences ka mean hai.

## Code likho

Input padho, `calm_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Shuru ke dinon mein `window` se divide karna. Tab line 0 ke paas se shuru hoti hai aur aisi badhat dikhati hai jo kabhi hui hi nahi.

**Tum chunte ho ki kitna bhoolna hai; wahi chunaav tay karta hai ki tum kitne late hoge.**
