## Samasya

**Crackers ke us block ka sabse bada XOR batao jiska total jalne ka time T se zyada na ho.**

```text
Input     Output
4 5       7
4 1 6 3
2 3 1 4
```

Cracker 2 aur 3 5 seconds me aate hain aur 1 XOR 6 = 7 dete hain. Cracker 1 bhi lene par 6 seconds lagte.

## Samasya samjho

- Show padosi crackers ka block hai jisme kam se kam ek cracker ho.
- Uska time sum hai aur colour XOR.
- Koi akela cracker bhi fit na ho to jawab -1 hai.

> **Note:** Lamba block hamesha zyada rangeen nahi hota, kyunki XOR chhota bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: do crackers ki window

Codes 3, 5, 6 lo, har ek 1 second jalta hai, aur T = 2. Prefix XORs 0, 3, 6, 0 hain. End 1 par partner 0 hai, milta hai 3. End 2 par partners 0 aur 3, milte hain 6 aur 5. End 3 par value 0 bahar hai, to partners 3 aur 6, milte hain 3 aur 6. Jawab 6 hai.

**Kyun ye example?** Aakhri step me purani prefix value ko nikalna padta hai; jo tree kuch nahi bhoolta wo 3 seconds ka show le lega.

### Brute force

Har start se tab tak badho jab tak time fit ho. T bada ho to 100000 crackers par ye karib 5 billion blocks hain.

### Optimal

Crackers l+1 se r ka XOR `pre[r] XOR pre[l]` hai. Fixed r ke liye allowed l kisi `left` se r-1 tak hain, aur `left` kabhi peeche nahi jaata. Prefix values ko aise binary tree me rakho jo har node par ginti rakhe. `left` se pehle wali values hatao, phir sabse upar ke bit se chalo aur ulta bit lo jab uski ginti zero se zyada ho.

## Code likho

Input padho, `bestShow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cracker-string-burn-time-budge-run]]

Time complexity O(20 · n) hai aur extra space O(20 · n) hai.

Aam galti: value hata dena par uski khaali branch me phir bhi ghus jaana.

**Partners ek chalti window hon to XOR tree ko counts chahiye taaki wo bhool sake.**
