## Samasya

**Teeno behno ka total raasta sabse kam karne wala ghar batao.**

```text
Input            Output
7                2 5
1 2 3 4 5 -1 6
4 5 6
```

Sample 1 me jodi 4 aur 5 ghar 2 par milti hai, aur baaki dono jodiyan ghar 1 par. Ghar 2 zyada gehra hai. Raaste 1, 1 aur 3 gali ke hain, kul 5.

## Samasya samjho

- Koi bhi ghar chun sakte ho, sirf sabka buzurg nahi.
- Total me har behen ki galiyan judti hain.
- Behno ke beech ke teeno raaste ek ghar se guzarte hain.

> **Note:** Teen me se do jodiyan hamesha ek hi ghar par milti hain. Teesri wahin ya neeche milti hai, aur neeche wala jawab hai.

## Hal tak pahuncho

### Example 1: do paas, ek door

`1 2 3 4 5 6 7` lo, ghar 4, 6 aur 7. Jodi 4, 6 ghar 1 par, 6, 7 ghar 3 par, 4, 7 ghar 1 par milti hai. Sabse gehra 3 hai. Raaste 3, 1 aur 1, total 5. Ghar 1 par ye 6 hota.

**Kyun ye example?** Jawab teeno ka saajha buzurg nahi hai.

### Brute force

Har ghar aazmao aur teen raaste shuru se naapo. Lambi line me karib 10^8 steps.

### Optimal

Jo ghar behno ke teeno raaston par hai usse behtar kuch nahi: usse door jaane par zyada se zyada ek behen ka fayda aur do ka nuksaan hai. Wo ghar teen jodi lowest common ancestors me sabse gehra hai. Har behen ka raasta teen me se do jodi raaston par hai, to total teeno doorion ke jod ka aadha hai. O(n).

## Code likho

Input padho, `bestHouse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-sisters-least-travel-hou-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: teeno ke saajhe buzurg par milna, jo bahut upar ho sakta hai.

**Teen nodes ke liye sabse achhi jagah sabse gehra jodi-milan hai.**
