## Samasya

**Scores ki har row ko aise shares mein badlo jinka sum 1 ho, aur wo ek number nikaalo jo row ki powers ka sum 1 kar de.**

```text
Input               Output
1                   0.090030573 0.244728471 0.665240956 -3.407605964
2 3                 0.333333333 0.333333333 0.333333333 -1.098612289
1.000 2.000 3.000
0.000 0.000 0.000
```

Row 1 mein tarah 3 ko 20.085537 / 30.192875 = 0.665241 milta hai. 30.192875 ka logarithm 3.407606 hai, isliye shift -3.407606 hai.

## Samasya samjho

- Har row alag hai: ek buyer ke scores doosre ke baare mein kuch nahi kehte.
- Shares ka kram wahi hai jo scores ka kram hai.
- Sirf scores ke beech ka farq maayne rakhta hai, isliye scores 0, 1 aur 1000, 1001 wahi shares dete hain.

> **Note:** Score sabse achhe score se bahut neeche ho to share output mein 0 tak round ho sakta hai. Shift mein ye dikkat kabhi nahi hoti, wo lagbhag minus sabse bada score hai.

## Hal tak pahuncho

### Example 1: do door ke scores

Scores 1000 aur 1001 lo. 1001 ghatao: wo -1 aur 0 ban jaate hain. Powers 0.367879 aur 1 hain, milakar 1.367879. Shares 0.268941 aur 0.731059 hain. Shift -(1001 + 0.313262) = -1001.313262 hai.

**Kyun ye example?** $e^{1000}$ float mein nahi aata, phir bhi jawab mein shift ke siva kuch bada nahi hai, aur shift ek seedha sum hai.

### Brute force

Har share ek bhaag $e^{s_i - s_j}$ ka sum hai, saari tarah par. Bade farq ki jaanch ke saath ye safe hai, par har share par $k$ steps lagte hain, ek row par $k^2$.

### Optimal

Row ka sabse bada score $m$ hai. Powers $e^{s_j - m}$ zyada se zyada 1 hain, aur unmein se ek theek 1 hai, isliye unka sum $S$ 1 aur $k$ ke beech hai. Shares ke liye $S$ se bhaag karo. Row ka poora sum $e^{m} S$ hai, isliye uska logarithm $m + \log(S)$ hai aur shift uska minus. `keepdims=True` se row ka sabse bada score aur sum shape `(n, 1)` ke column rehte hain aur har row par theek baithte hain.

## Code likho

Input padho, `row_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Poore table ka sabse bada score lena. Overflow ruk jaata hai, par jis buyer ke saare scores 1000 neeche hain use 0 / 0 milta hai.

**Softmax sirf farq dekhta hai, isliye har row ko wahan le jao jahan numbers chhote hon.**
