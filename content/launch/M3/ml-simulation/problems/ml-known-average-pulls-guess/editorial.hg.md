## Samasya

**Pata hue average wale side numbers se hilte hue mean ko sudharo, un weights ke saath jo sabse kam phailaav chhodte hain.**

```text
Input   Output
1       11.80000000 0.01538462
4 1     1.60000000
7
10 6
14 8
16 10
20 12
```

Side number ka mean 9 hai jabki sachcha 7 hai, aur uska sabse achha weight 32 / 20 = 1.6 hai. Isliye mean 15 badal kar 15 - 1.6 × 2 = 11.8 ho jaata hai.

## Samasya samjho

- Koi bhi tay weights score ka sachcha average nahi badalte, kyunki har sudhaar ka sachcha average 0 hai.
- Weights ek saath chune jaate hain, ek ek karke nahi.
- Sachche average `m` mean ko khiskaate hain, par weights ya phailaav ko kabhi nahi badalte.

> **Note:** Agar phailaav ka 0.25 bacha ho, to ye runs lagbhag chaar guna seedhe runs jitne achhe hain.

## Hal tak pahuncho

### Example 1: teen runs ki shaam

Scores 2, 5, 5 aur dice total 1, 2, 3, sachcha average 1. Centred values -2, 1, 1 aur -1, 0, 1 hain. Weight (2 + 0 + 1) / 2 = 1.5 hai. Dice ka mean 2, yaani 1 zyada hai, isliye jawab 4 - 1.5 = 2.5. Phailaav 6 se 1.5 hota hai, yaani 0.25 bacha.

**Kyun ye example?** Ye haath se jaanchne layak chhota hai, aur fit poora perfect nahi hai.

### Brute force

Sabse kam phailaav ki `k` shartein exact fractions mein likho aur eliminate karo. Sahi hai, par 12,000 runs mein fractions bahut lambe ho jaate hain.

### Optimal

Sudhare hue scores ka mean phailaav se hat jaata hai, isliye scores aur har column ko centre karo. Tab phailaav `yc - xc b` ki lambai ka square hai, yaani least squares. Singular values wala solver column dohraaye jaane par sabse chhota `b` bhi deta hai. Jo column kabhi nahi badalta usme rounding se 1e-17 jaisi dhool reh sakti hai, isliye use pehle zero karo.

## Code likho

Input padho, `pull_guess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k^2) hai aur extra space O(n k) hai.

Aam galti: Bina centre kiye `x - m` par fit karna. Tab weights average score ko bhi samjhaane lagte hain.

**Jis luck ko naap sakte ho, use wapas bhi le sakte ho.**
