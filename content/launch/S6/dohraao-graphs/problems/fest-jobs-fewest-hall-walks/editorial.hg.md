## Samasya

**Saare kaam aise order me karo ki team halls ke beech kam se kam baar chale.**

```text
Input     Output
4 2       1
2 1 1 1
1 2
3 4
```

Kaam 1 hall 2 ka akela kaam hai aur kaam 2 uska intezaar karta hai. Pehle kaam 1 karke ek baar chalne se sab ho jata hai, to jawab 1 hai.

## Samasya samjho

- Rule, `a` se `b` ki taraf ek edge hai.
- Sirf lagataar kaamon ke beech hall badalne ki keemat hai.
- Pehla hall apni marzi se chun sakte ho.

> **Note:** Chalu hall ka ready kaam kar lena kabhi nuksaan nahi karta: usse sirf aur kaam ready hote hain.

## Hal tak pahuncho

### Example 1: do chains jo cross karti hain

Kaam halls 2, 1, 1, 2 me lo, rules 1 2 aur 3 4. Hall 2 se shuru karke team kaam 1 karti hai, chalti hai, kaam 2 aur 3 karti hai, chalti hai, aur kaam 4 karti hai. Ye 2 walks hain. Hall 1 se: kaam 3, walk, kaam 4 aur 1, walk, kaam 2, phir bhi 2.

**Kyun ye example?** Har chain ko akele ek badlaav chahiye, par saath me do lagte hain.

### Brute force

Finished kaamon ke sets par memory rakh kar har allowed order try karo. Ye karib 20 kaam tak hi chalta hai.

### Optimal

Har kaam ke bache hue rules gino aur har hall ki ek ready list rakho. Jab tak chalu hall ki list khali na ho, wahin raho aur naye ready kaam unki list me daalo. Khali ho to ek baar chalo. Ye dono starting halls ke liye karo aur chhoti ginti rakho. Koi kaam kabhi ready na ho to circle hai.

## Code likho

Input padho, `fewestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-jobs-fewest-hall-walks-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: rules ki kisi ek chain ke sabse zyada badlaav ko jawab maan lena. Ulti disha wali chains ek extra walk karwati hain.

**Prerequisites aur do type hon, to badalne se pehle ek type khali karo.**
