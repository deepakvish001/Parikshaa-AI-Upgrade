## Samasya

**Script ko sune hue words se sabse kam cost par milao aur har script word ko time do.**

```text
Input                    Output
1                        2
5 4 9.00                 1.000000 1.500000
raja aaj nadi par gaya   1.500000 2.000000
raja 1.00 1.50           2.000000 4.000000
aaj 1.50 2.00            4.000000 4.400000
bhar 4.00 4.40           5.000000 5.600000
gaya 5.00 5.60
```

Kul cost 2 hai: ek galat suna word aur ek chhoota word. Chhoota hua `nadi` `aaj` aur `bhar` ke beech ki khamoshi bharta hai.

## Samasya samjho

- Galat suna word bhi batata hai ki kuch kab bola gaya, isliye uska time kaam aata hai.
- Bina saathi ka heard word kuch nahi deta.
- Akele words gap baant lete hain; gap ki length 0 bhi ho sakti hai.

> **Note:** Tie order maayne rakhta hai. Kai alignments ki sabse kam cost barabar ho sakti hai, aur unse alag time milte hain.

## Hal tak pahuncho

### Example 1: ek tie

Script `a b`, heard `x` 2 se 3 tak, film ki length 6. Cost 2 hai. (2, 1) se `b` aur `x` ki jodi ki cost 1 hai aur `a` akela bachta hai: 1 + 1 = 2, isliye jodi li jaati hai. Phir `a` ko 0 se 2 aur `b` ko 2 se 3 milta hai.

**Kyun ye example?** `a` aur `x` ki jodi ki cost bhi itni hi hai, aur sirf diya hua kram faisla karta hai.

### Brute force

Har alignment aazmana bahut zyada badh jaata hai, isliye seedha tareeka bhi har prefix jodi ki cost yaad rakhta hai.

### Optimal

Har cell ko sirf apne teen padosi chahiye. Left se aane wala hissa poori row ke liye ek saath ho sakta hai: column number ghatao, running minimum lo, aur wapas jodo. Wapas chalne mein zyada se zyada m + n kadam hain. Phir saathi ki list par ek pass gaps bhar deta hai.

## Code likho

Input padho, `lend_clock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n) hai aur extra space O(m · n) hai.

Aam galti: Aakhri akele words ke liye film ka ant aakhri heard word ke end ko maan lena.

**Table cost dhundti hai, wapas ka raasta saathi dhundta hai, aur saathi ghadi laate hain.**
