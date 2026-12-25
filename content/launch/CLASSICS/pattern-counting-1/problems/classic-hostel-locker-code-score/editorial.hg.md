## Samasya

**Guess ke placed aur misplaced digits gino.**

```text
Input   Output
3052    2 2
5032
```

0 aur 2 wali positions match hoti hain. Secret me 3, 5 bache aur guess me 5, 3, jo dono taraf jodi bana lete hain.

## Samasya samjho

- Placed digit ko same position par same digit chahiye.
- Misplaced digits un positions ki jodiyan hain jo match nahi hui.
- Secret aur guess ka har digit zyada se zyada ek baar use hota hai.

> **Note:** Repeated digits me kisi ek digit ka jawab uske do bache counts me se chhota hota hai.

## Hal tak pahuncho

### Example 1: dono taraf repeat

Secret 2234, guess 3222. Position 2 placed hai. Bache: secret 2, 3, 4 aur guess 3, 2, 2. Digit 2 ek baar jodi banata hai, digit 3 ek baar, digit 4 kabhi nahi. To score 1 aur 2 hai.

**Kyun ye example?** Guess me do free 2 hain par secret me ek hi, to unme se ek hi gina jaata hai.

### Brute force

Har unmatched guess digit ke liye secret me free barabar digit dhoondo. 100000 digits par ye karib 10^10 steps hain.

### Optimal

Misplaced digits ke liye position nahi, sirf count chahiye. `balance[d]` rakho: bacha secret digit 1 jodta hai, bacha guess digit 1 ghatata hai. Secret digit ko balance negative mile to pehle ka guess digit wait kar raha tha, ek jodi gino. Positive balance wale guess digit ke saath bhi yahi karo. Har jodi ek hi baar ginti hai, ek hi pass me.

## Code likho

Input padho, `scoreGuess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-locker-code-sco-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: guess digit ko us secret digit se jod dena jo aage placed match ke liye chahiye.

**Pehle exact match niptao, phir sirf counts matter karte hain.**
