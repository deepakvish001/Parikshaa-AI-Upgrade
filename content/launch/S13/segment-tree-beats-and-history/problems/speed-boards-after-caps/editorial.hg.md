## Samasya

**Speed limits par ranges me cap lagta hai aur badhat hoti hai. Gino ki do parts ke beech driver ko kitne boards dikhte hain.**

```text
Input         Output
4 6           4
60 80 60 40   2
1 1 4 70      2
3 1 4
1 1 3 50
3 1 4
2 1 1 5
3 1 3
```

Cap 70 sirf 80 ko girata hai, aur wo sabse badi limit hi rehti hai, to saare 4 boards rehte hain. Cap 50 teen limits ko barabar kar deta hai, aur do boards hat jaate hain.

## Samasya samjho

- Jawab 1 plus `l..r` ke andar un padosiyon ki ginti hai jo alag hain.
- Pehla board hamesha gina jaata hai, chahe `l` se pehle wale part ki limit wahi ho.

> **Note:** Yahan sirf comparisons matter karte hain. Asli speed kabhi print nahi hoti.

## Hal tak pahuncho

### Example 1: ek aasaan cap aur ek mushkil cap

Limits 20 90 90 50 lo. Cap 60 se 20 60 60 50 banta hai: 60, 50 se upar hai, order wahi hai, aur abhi bhi 2 badlav hain. Ab cap 50 se 20 50 50 50 banta hai. Wo doosri sabse badi limit se milta hai, do groups ek ho jaate hain, aur sirf 1 badlav bachta hai.

**Kyun ye example?** Isse wo seema saaf dikhti hai jahan cap ek tag hai aur jahan use neeche jaana padta hai.

### Brute force

Ek ek part badlo aur compare karo. Ye 40000 · 20000 = 800 million steps hain.

### Optimal

Har block me sabse badi aur doosri sabse badi limit, dono siron ki limit, aur andar ke badlavon ki ginti rakho. Badhat sabko saath le jaati hai. Doosri sabse badi se upar ka cap sirf sabse bade group ko hilata hai, aur saari limits ka order wahi rehta hai, to `changes` bhi wahi rehta hai. Sirf wo sire saath hilte hain jo sabse badi limit ke barabar hain. Doosri sabse badi par ya usse neeche ka cap neeche jaata hai. Wahan block ke kam se kam do groups ek ho jaate hain, aur isi se extra steps ka kharcha nikalta hai. Do blocks jodte waqt, agar left ki aakhri limit right ki pehli limit se alag hai to 1 jodo.

## Code likho

Input padho, `speedBoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:speed-boards-after-caps-run]]

Time complexity O((n + q log n) log n) amortized hai aur extra space O(n) hai.

Aam galti: cap doosri sabse badi limit ke barabar ho tab bhi tag laga dena. Tab do groups barabar hain, par purane boards abhi bhi gine jaate hain.

**Agar tag block ka order bachata hai, to wo har us cheez ko bachata hai jo comparisons se tay hoti hai.**
