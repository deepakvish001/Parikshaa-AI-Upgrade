## Samasya

**Sabse chhote denominator wali fraction dhoondo jo `a/b` se kam na ho aur `c/d` se chhoti ho, aur Stern-Brocot tree me uski depth.**

```text
Input      Output
5          1 3 2
1 3 1 2    1 2 1
2 5 3 4    1 1 0
1 1 2 1    7 10 5
7 10 5 7   3 1 2
9 4 7 2
```

Pehla range 1/3 se 1/2 hai. Denominator 1 aur 2 se andar kuch nahi milta, aur 3 se 1/3 milta hai, jo root se do moves neeche hai.

## Samasya samjho

- `a/b` allowed hai, `c/d` nahi.
- Root `1/1` ke liye 0 moves.
- Dono ends lowest terms me hon ye zaroori nahi.

> **Note:** Jawab ek arab moves neeche ho sakta hai, to tree me ek ek move nahi chal sakte.

## Hal tak pahuncho

### Example 1: aadhe se upar ek patla range

4/7 se 3/5 se pehle tak ka range lo. Root 1/1 bada hai, to left me 1/2. Wo 4/7 se chhota hai, to right me 2/3. Wo bada hai, to left me 3/5. Wo upper end ke barabar hai, to phir left me 4/7, jo allowed hai. Jawab `4 7`, 4 moves.

**Kyun ye example?** Isme dono ends dikhte hain, 3/5 mana hai aur 4/7 liya jaata hai.

### Brute force

`q` = 1, 2, 3 try karo jab tak koi numerator fit na ho. Patle range me `q` 10^9 ke paas chahiye.

### Optimal

Tree node ke do bounds ke beech ki har fraction ka numerator aur denominator mediant se chhota nahi hota. To range ke andar aane wala pehla mediant sabse aasaan hai. Jab tak mediant chhota hai, kai right moves lagataar aate hain. Sabse bada `k` jisme `(lp + k·rp)/(lq + k·rq) < a/b` ho, ek division se milta hai, aur left runs `≥ c/d` ke saath waisi hi hain. `k` ko move count me jodo. Runs Euclid ke algorithm jaisi chalti hain, to bahut kam hoti hain.

## Code likho

Input padho, `gateRatio` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bus-gate-simplest-ratio-run]]

Time complexity O(t · log max) hai aur extra space O(1) hai.

Aam galti: floating point se compare karna. Itni paas ki fractions barabar lagne lagti hain, isliye cross multiply karo.

**Tree me steps me nahi, runs me utro.**
