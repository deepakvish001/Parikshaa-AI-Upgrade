## Samasya

**Un chauraahon ko gino jinki har informer se doori uski batayi doori ke barabar hai.**

```text
Input   Output
5 2     1 3
1 2
2 3
2 4
4 5
1 2
5 3
```

Tip 1 chauraahe 3 aur 4 ko chhodti hai. Tip 2 chauraahe 5 se 3 minute maangti hai, jo sirf chauraahe 3 par hai.

## Samasya samjho

- `d[i]` theek shortest doori hai, koi limit nahi.
- Tree me do chauraahon ke beech ek hi raasta hota hai.
- Ek chauraahe par alag `d` wali do tips kabhi saath sach nahi ho sakti.

> **Note:** Har chauraahe ko saari tips se ek ek karke check karna bahut slow hai.

## Hal tak pahuncho

### Example 1: ek chhoti gali aur do tips

Line 1-2-3 lo, tips "chauraahe 1 se 1 minute" aur "chauraahe 3 se 1 minute". Chauraahe 2 par dono differences 0 hain. Chauraahe 1 par wo -1 aur 1 hain, to sabse bada 1 hai aur wo fail hota hai.

**Kyun ye example?** Ek difference chhota padta hai aur doosra bada, isliye dono taraf check karna zaroori hai.

### Brute force

Har tip se tree search karo aur chauraahe kaatte jao. Ye O(n·k) hai, lagbhag 10^9 steps.

### Optimal

Har `x` ke liye poochho ki `dist(x, v) - d` ka sabse bada aur sabse chhota kya hai. Saare differences 0 theek tab hain jab dono 0 hon. Har tip apne chauraahe par ek shuruaati value `-d` hai. Values leaves se upar jama karo, phir root se neeche bhejo. Minimum seedha neeche diya ja sakta hai. Maximum ke liye parent ko wo best branch deni hai jo is child se nahi jaati, isliye do best rakho.

## Code likho

Input padho, `fittingPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:places-that-fit-every-tip-run]]

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: parent ka maximum usi child ko wapas dena jahan se wo aaya tha.

**"Sab zero" ka matlab hai "maximum zero aur minimum zero", aur tree par dono aasaan hain.**
