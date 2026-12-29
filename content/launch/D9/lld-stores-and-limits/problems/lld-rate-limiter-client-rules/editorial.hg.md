## Samasya

**Har client ko kisi bhi kism ke niyam par chalne do, apni alag ginti ke saath.**

```text
Input               Output
8                   yes
sliding calm 2 10   yes
set ravi calm       no
ask ravi 8          yes
ask ravi 9          yes
ask ravi 12         1
ask mina 12
ask ravi 22
denied ravi
```

ravi 10 seconds mein do requests kar sakta hai. 12 par 8 aur 9 wali abhi ginti mein hain, 22 par nahi. mina ki ginti alag hai, default niyam par.

## Samasya samjho

- `Rule` ek vivaran hai: do numbers jo kabhi nahi badalte. Ek rule object kai clients ke kaam aa sakta hai.
- `Meter` ek yaad hai: ek client ne ab tak kitna istemal kiya.
- Naye sire se shuru karna matlab bas naya meter.

> **Note:** Rule ek strategy hai, aur `newMeter` uske saath chalne wali state ki chhoti si factory.

## Hal tak pahuncho

### Example 1: 1 token ka bucket jo har 10 seconds mein bharta hai

5 wali request iklauta token le leti hai. 9 par koi token nahi. 10 par ek wapas aata hai aur le liya jaata hai. 19 par bucket khaali hai, 20 par phir ek hai.

**Kyun ye example?** 9 par mana hui request ko 10 wala token late nahi karna chahiye.

### Brute force

Ek class jisme har kism ka `if` ho, aur windows, logs, tokens ke maps. Teen kismon par jawab sahi hai. Chauthi ke liye use phir kholna padega, aur bahar se aaya `Pause` kabhi fit nahi hota.

### Optimal

Teen rule classes apne numbers rakhti hain, aur har ek apna meter banati hai. Limiter mein do maps hain, client se uska niyam aur client se meter. `setRule` aur `clearRule` meter phenk dete hain, aur `allow` meter na hone par naya banata hai. Isliye limiter mein windows ya tokens ki ek bhi line nahi.

```text
  RateLimiter -------------------> «interface» Rule
  allow, setRule        0..*         newMeter()
  clearRule, denied                    ^
       |                               |
       | one for each client   FixedWindow  SlidingLog
       v                       TokenBucket  Pause (the program's)
  «interface» Meter                    |
    tryTake(now)  <--------------------+
                        makes
```

## Code likho

Ek `RateLimiter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a request on average hai aur extra space O(limit) for each client hai.

Aam galti: Ginti ko rule object ke andar rakhna. Ek client ke saath sahi lagta hai. Do clients ko wahi rule mila to ek doosre ka bucket khaali kar deta hai.

**Jo tay hua hai use us se alag rakho jo kharch ho chuka hai.**
