## Samasya

**Kernel ki chhupi space mein sabse zyada failaav wali directions dhoondho, phir har nayi patti ko wahan ke coordinates do.**

```text
Input       Output
1           0.63212056
2 3 1 1 1   0.56219239
0.0000      -0.56219239
1.0000      0.32873999
0.0000
1.0000
0.2500
```

Do purani pattiyon mein ek hi direction hai, ek patti se doosri tak. Spread 0.632121 hai, barabar banta hua, isliye har purani patti beech se 0.562192 door hai.

## Samasya samjho

- Mean sirf purani pattiyon ka hai; nayi pattiyan use kabhi nahi badaltin.
- Spread squares ka sum hai, isliye wo khud eigenvalue hai.
- Sign pehli purani patti se tay hota hai.

> **Note:** Jo patti sabse door hai uski kernel row zeros ki hai, par map par uski jagah zero nahi hai.

## Hal tak pahuncho

### Example 1: pattiyon ke do group

Do purani pattiyan lo jinka kernel 0.5 hai. Centred matrix diagonal par 0.25 aur bahar -0.25 hai. Eigenvector (1, -1) bata root 2 hai aur eigenvalue 0.5. Pehli patti 0.25 ke root par aati hai, yaani 0.5.

**Kyun ye example?** Ye itna chhota hai ki check ho sake: coordinates ke squares 0.25 aur 0.25 judkar spread 0.5 dete hain.

### Brute force

Har jode ke liye chaaron means dobara nikalo aur matrix ko jode-jode karke haath se ghumao. 400 pattiyon par plain Python mein ye bahut dheema hai.

### Optimal

Do centred features ka product kholo: k mein se dono taraf ka mean ghatao aur grand mean jodo. Isse purani matrix centre hoti hai. Direction centred purani pattiyon ka mix hai jiske weights eigenvector hain, aur uski squared length eigenvalue hai, isliye uske root se divide karo. Nayi pattiyon ki row ke saath bhi yahi hota hai, purane column means aur purane grand mean ke saath.

## Code likho

Input padho, `map_leaves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + m n (d + k)) hai aur extra space O(n^2 + m n) hai.

Aam galti: Nayi rows ko unke apne means se centre karna. Tab patti ki jagah is par tik jaati hai ki uske saath kaun aaya.

**Map ek baar purani pattiyon se banta hai; nayi patti use sirf padhti hai.**
