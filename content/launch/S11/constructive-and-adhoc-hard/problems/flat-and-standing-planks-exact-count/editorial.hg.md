## Samasya

**Ek pillar wale kamre ko do square ke planks se aise dhako ki theek h lete hon.**

```text
Input       Output
1           ||--|||
5 7 6 2 4   |||#|||
            --|----
            |||||--
            |||||--
```

5 by 7 kamre me 17 planks hain. Pillar row 2, column 4 par ho to lete planks 4, 6, ..., 14 ho sakte hain, aur 6 maange gaye hain.

## Samasya samjho

- Pillar ke baad `n·m − 1` squares bachte hain, har plank ke do.
- `h` sirf lete planks ginta hai.
- Bahut zyada aur bahut kam, dono namumkin ho sakte hain.

> **Note:** Bounds is par tikte hain ki pillar odd row me hai ya even row me.

## Hal tak pahuncho

### Example 1: teen by paanch kamra

n = 3, m = 5, pillar row 1, column 1 par, aur h = 2 lo. Pillar wali row me 2 lete planks aate hain: uske baaki 4 squares. Rows 2 aur 3 me column 1 me ek khada plank aur do 2 by 2 squares. Isse 6 lete planks bante hain. 2 ke liye dono squares ko khada kar dete hain. Bounds 2 aur 6 hain, to 2, 4 aur 6 sab mumkin hain.

**Kyun ye example?** Ye neeche wale bound tak pahunchta hai, jahan ghoom sakne wala har square ghoom chuka hai.

### Brute force

Planks bichhane ka har tareeka try karo. Tareeke exponential badhte hain.

### Optimal

Kamra tabhi dhakta hai jab n aur m odd hon aur pillar ka rang kone jaisa ho, yani r + c even. Bina pillar wali odd length ki row me khade planks ke neeche odd ginti ke squares chahiye. Row dar row ginne par sabse kam khade planks odd r ke liye (n−1)/2 aur even r ke liye (n+1)/2 hain. Columns se isi tarah sabse kam lete planks milte hain. Khade planks ki ginti ki parity nahi badalti. Odd r ke liye pillar wali row ko leta bharo, aur baaki har do rows me column 1 me ek khada plank aur 2 by 2 squares. Even r ke liye pillar ke 3 by 3 me chaar planks ka pahiya, uske bagal me 3 by 2 blocks, aur baaki jagah row pairs. Ek square palatne se h 2 badalta hai, aur sab palatne par neeche wala bound milta hai.

## Code likho

Input padho, `layPlanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flat-and-standing-planks-exact-run]]

Time complexity O(n·m) hai aur extra space O(n·m) hai.

Aam galti: har pillar position ke liye ek hi bounds lagana.

**Dono siron ko rows aur columns se prove karo, phir chhote flips se beech ke sab banao.**
