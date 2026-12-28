## Samasya

**Team ke do functions mein galti dhoondho aur dono ko formulas ke hisaab se karo.**

```text
Input                              Output
1                                  5.000000 5.000000 3.465736 0.000000 54.000000 36.000000 54.365637 10.000000
1 10 10 5 5 1
50 40 20 10 60 45 40 10 2 -4 5 0
```

Anchor 20 chauda aur 10 ooncha hai. 5 neeche khisakna uski aadhi height hai, isliye `encode` ko 5 dena chahiye. Team ka program width se divide karta hai aur 2.5 deta hai.

## Samasya samjho

- Khisakna anchor ki sides mein naapa jaata hai: x widths mein, y heights mein.
- Weights sirf training ke liye numbers ka scale badalte hain; `decode` unhe pehle hatata hai.
- Limit sirf badhne par lagti hai, us log size par jismein weight nahi hai.

> **Note:** Aam limit log(1000 / 16) hai, lagbhag 4.135. Isse anchor zyada se zyada 62.5 guna badh sakta hai.

## Hal tak pahuncho

### Example 1: chapta anchor, 40 by 10

Weights 10, 10, 5, 5 hain, limit 1 hai aur prediction 0, 5, 4, 0. y mein khisakna 0.5 * 10 = 5 hai, 0.5 * 40 = 20 nahi. Log width 4 / 5 = 0.8 hai, limit se kam, isliye width 40 * 2.2255 = 89.02. Pehle 4 ko 1 par kaatne se 0.2 milta aur sirf 48.86.

**Kyun ye example?** Ek hi row mein dono galtiyan dikhti hain, aur weights 1 wale square anchor par ek bhi nahi.

### Brute force

Har formula ek row ke liye naam wale numbers se likho. Bahut boxes par ye Python mein dheema hai, par array code ko jaanchne ke liye achha hai.

### Optimal

Slice `[:, 2:3]` sirf width rakhta hai, aur broadcasting chupchaap use y ke liye bhi laga deta hai. Dono functions ko `[:, 2:]` chahiye, taaki x ko width mile aur y ko height. `decode` mein limit andar jaati hai: pehle weights se divide karo, phir minimum lo.

## Code likho

Input padho, `encode` aur `decode` ko call karo, aur jo wo lautayein use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Round trip par bharosa karna. Dono functions width lagate the, isliye galti andar gayi aur wapas nikal gayi.

**Box ke code ko aisi shapes par jaancho jo square na hon.**
