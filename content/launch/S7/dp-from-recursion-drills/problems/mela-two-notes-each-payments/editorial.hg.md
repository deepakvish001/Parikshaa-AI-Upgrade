## Samasya

**Har value ke zyada se zyada do tokens se theek S dene ke tareeke gino.**

```text
Input     Output
4 5       4
1 2 3 4
```

Chaar selections ka jod 5 hai: 1+4, 2+3, 1+2+2 aur 1+1+3.

## Samasya samjho

- Saari values alag hain.
- Ek tarah ke tokens ek jaise hain.
- Har tarah ke kitne lage, bas yahi maayne rakhta hai, kram nahi.

> **Note:** State: kitni tarah dekh li aur kitni rakam bachi. Transition: agli tarah ke 0, 1 ya 2 lo. Base case: rakam 0 ka ek tareeka.

## Hal tak pahuncho

### Example 1: do tarah ke tokens

Values 2 aur 3 aur S = 7 lo. Value 2 ke baad rakam 0, 2 aur 4 ka ek ek tareeka hai. Value 3 ke saath rakam 7 ko purane 7, 4 aur 1 ke tareeke milte hain: 0 + 1 + 0 = 1, yaani 2+2+3.

**Kyun ye example?** Isse dikhta hai ki sirf purani entries padhi jaati hain, aur doosra token maayne rakhta hai.

### Brute force

Har tarah par teen choices ke saath recursion karo. 100 tarah ho to 3 ki power 100 selections.

### Optimal

Ab tak dekhi tarah se har rakam ke tareekon ki ginti rakho. v value wali nayi tarah ways[s] ko ways[s] + ways[s−v] + ways[s−2v] banati hai, sab purani values. s ko S se neeche chalane par chhoti entries purani rehti hain, to ek array kaafi hai. Har jod ke baad remainder lo.

## Code likho

Input padho, `payWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-two-notes-each-payments-run]]

Time complexity O(n · S) hai aur extra space O(S) hai.

Aam galti: ek hi array me s ko neeche se upar chalana. Tab ek tarah baar baar lag jaati hai.

**Loop ki disha tay karti hai ki cheez kitni baar lag sakti hai.**
