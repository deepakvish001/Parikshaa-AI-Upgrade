## Samasya

**Har length scale ke liye readings ki log density ke teen terms nikalo, aur sabse bade total wali length scale chuno.**

```text
Input     Output
1         0.50000000
1 2 3 1   -0.50000000 -0.69314718 -0.91893853 -2.11208571
7         -0.50000000 -0.69314718 -0.91893853 -2.11208571
2
5 0.5
```

Ek reading ka koi padosi nahi, isliye dono length scales matrix 4 aur wahi teen terms deti hain. Tie 0.5 ko jaati hai.

## Samasya samjho

- Pehla term us covariance ko inaam deta hai jo aisi hi readings ki ummeed karta hai.
- Doosra us covariance ko saza deta hai jo lagbhag koi bhi readings maan leta.
- Teesra sirf `n` par tika hai, isliye chunaav kabhi nahi badalta.

> **Note:** 0.01 ke aas paas variance wali 400 readings ka determinant sabse chhote float se bhi bahut neeche hai, jabki uska logarithm ek aam number hai.

## Hal tak pahuncho

### Example 1: do readings

s = 1, v = 1 lo aur ek hi ghante par do readings 1 aur 1. C ke diagonal par 2 aur bagal mein 1 hai, isliye determinant 3 hai. Fit term -(2/3)/2 = -0.3333, penalty term -log(3)/2 = -0.5493, constant -1.8379: total -2.7205.

**Kyun ye example?** Matrix itni chhoti hai ki haath se invert ho jaye.

### Brute force

Har length scale ke liye plain elimination karo. Das readings ke liye ye sahi hai, par 400 readings aur 12 length scales mein plain Python ke karodon steps lagte hain.

### Optimal

C ko lower triangle L guna uske transpose mein todo. Determinant L ke diagonal ke product ka square hai, isliye uske logarithm ka aadha us diagonal ke logarithms ka sum hai. L z = y ek baar solve karo to fit term milta hai, z ke squares ke sum ka minus aadha. Dono ek hi factor se aate hain, na determinant na inverse.

## Code likho

Input padho, `pick_length` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g n^3) hai aur extra space O(n^2) hai.

Aam galti: Pehle det aur phir log lena. Code chhote tests par chalta hai aur mahine bhar ki readings par infinity deta hai.

**Shuru se logarithm mein kaam karo, aur fit aur penalty ko aapas mein tay karne do.**
