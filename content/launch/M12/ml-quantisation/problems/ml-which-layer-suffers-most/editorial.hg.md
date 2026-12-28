## Samasya

**Naapo ki har layer akele round hone par output ko kitna bigaadti hai, sabse buri `m` layers exact rakho, aur baaki sab round karke network ko naapo.**

```text
Input     Output
1         0.417600000 3.896100000
2 2 2 1   2
2 2 1     0.417600000
1 2
-1 1
1 0.4
-0.3 1
0 0.5
2
0.9
1
```

Layer 2 ko round karne se uska doosra weight 0.9 gir jaata hai, jo jawab ka zyada hissa laata hai, isliye use hi bachana hai.

## Samasya samjho

- Error poore network ke output par padha jaata hai, hamesha exact jawab ke saamne.
- Bias kabhi round nahi hote, aur aakhri layer mein ReLU nahi hai.
- Mix ek naya network hai aur use apna run chahiye.

> **Note:** Asli kaam mein kuch sau examples ka run kaafi hota hai. Sirf weights poori baat nahi batate; kaunse weights maayne rakhte hain ye inputs tay karte hain.

## Hal tak pahuncho

### Example 1: ek ek number ki do layers

Input 1 hai, weights 2 aur 3 hain, aur bias 0 hai, isliye jawab 6 hai. Maano rounding unhe 2.5 aur 2 bana deti hai. Sirf layer 1: 7.5, squared farq 2.25. Sirf layer 2: 4, squared farq 4. Dono: 5, squared farq 1, 6.25 nahi.

**Kyun ye example?** Dono badlaav ulti taraf kheenchte hain, isliye alag alag errors ka jod galat hai.

### Brute force

Har example ko har badle hue network se weights par loops chala kar guzaro. 1,950 examples, 8 layers aur kareeb 25,000 weights par das runs mein lagbhag 500 million products lagte hain, bahut zyada.

### Optimal

Har matrix ki round ki hui copy ek baar banao. Ek run matrices ki list leta hai aur poore batch ko `@` se guzaarta hai, isliye saari rows saath hoti hain. Har list aise banao ki badli hui layer ki copy lo aur baaki jagah exact matrix. Phir `m` baar bacha hua sabse bada error chuno aur aakhri list chalao.

## Code likho

Input padho, `keep_exact` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L * n * weights) hai aur extra space O(n * d) hai.

Aam galti: Weights ke apne badlaav se ranking karna. Shuru ki layer ka chhota sa badlaav peeche ki layers bada bana sakti hain.

**Layer ko uske jawab par asar se parkho, uske dikhne se nahi.**
