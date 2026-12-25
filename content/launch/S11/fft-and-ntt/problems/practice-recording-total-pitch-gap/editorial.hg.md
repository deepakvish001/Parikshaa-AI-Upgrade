## Samasya

**Recording par phrase ki har jagah ke liye pitch ke absolute differences ka jod nikalo.**

```text
Input         Output
6 3           2 3 4 1
1 3 2 2 4 1
2 3 1
```

Recording 1 3 2 2 4 1 hai aur phrase 2 3 1. Uski chaar windows ke gaps 2, 3, 4 aur 1 aate hain, jagah dar jagah jodkar.

## Samasya samjho

- `recording[i]` aur `phrase[j]` 1 se 10 tak ki pitches hain.
- Start `s` har `j` ke liye `phrase[j]` ko `recording[s+j]` se milata hai.
- Starts `n−m+1` hain, aur sabke gaps print hote hain.

> **Note:** Pitches bahut chhoti hain, jabki `n` aur `m` bade hain. Solution ka raasta yahi hai.

## Hal tak pahuncho

### Example 1: teen notes ke saamne do

Recording 5 2 4 aur phrase 3 3 lo. Window 5 2 ka gap 2 + 1 = 3 hai. Window 2 4 ka gap 1 + 1 = 2 hai. Formula se pehli window (5+2) + (3+3) − 2·(3+2) = 3 deti hai, wahi jawab.

**Kyun ye example?** Isse dikhta hai ki window ke totals aasaan hain, aur asli mehnat sirf chhote wale notes ke jod me hai.

### Brute force

Phrase ko har window se note dar note milao. `n = 120000` aur `m = 60000` par ye lagbhag 3.6 billion steps hai.

### Optimal

|a − b| = a + b − 2·min(a, b) lagao. Window me `a` ka jod prefix sums se aata hai, aur `b` ka jod kabhi badalta nahi. Minimum ke liye: min(a, b) un levels L (1 se 10) ki ginti hai jahan a ≥ L aur b ≥ L dono hain. Ek level ke liye jahan note L tak pahunche wahan 1, baaki jagah 0 likho. Phrase wali array ulti karo aur dono arrays ko polynomials ki tarah multiply karo. `m−1+s` wala coefficient start `s` ki common jagahein ginta hai. Ye dason levels par jodo. Saare numbers modulus 998244353 se chhote rehte hain, isliye NTT ke jawab exact hain.

## Code likho

Input padho, `pitchGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:practice-recording-total-pitch-run]]

Time complexity O(10 · n log n) hai aur extra space O(n) hai.

Aam galti: window totals ka absolute difference le lena. Tab ek unchi aur ek neechi note ek doosre ko kaat deti hain, aur gap asli se chhota dikhta hai.

**Value range chhoti ho to values ko haan/na ki layers me kaato, aur har layer ko ek convolution banao.**
