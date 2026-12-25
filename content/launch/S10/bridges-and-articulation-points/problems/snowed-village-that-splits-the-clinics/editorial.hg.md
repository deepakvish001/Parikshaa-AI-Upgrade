## Samasya

**Wo gaon batao jinke band hone se pehle jude do clinics alag ho jaate hain.**

```text
Input   Output
5 5     2
.C..C   3 4
1 2
2 3
3 1
3 4
4 5
```

Ring 1-2-3 apne gaon ko jode rakhta hai, par gaon 4 aur 5 ka akela darwaza gaon 3 hai. Clinics 2 aur 5 par hain, to 3 ya 4 band karne se wo alag ho jaate hain.

## Samasya samjho

- `clinic` wo gaon batata hai jo maayne rakhte hain. Baaki gaon sirf raasta dete hain.
- Band gaon do alag hue clinics me nahi gina jaata.
- Map ke alag tukdon wale clinics kabhi jude hi nahi the, isliye saath me nahi gine jaate.

> **Note:** Koi gaon map ko todkar bhi nuksaan nahi karta, agar saare clinics ek hi taraf rahein.

## Hal tak pahuncho

### Example 1: ek fork jiski ek shaakh me clinic nahi

Line 1-2-3 lo, ek extra sadak 2-4, aur clinics 1 aur 3 par. Gaon 2 band karne par tukde 1, 3 aur 4 bachte hain. Inme se do me clinic hai, to 2 risky hai. 1, 3 ya 4 band karne par ek hi tukda rehta hai, to aur koi list me nahi.

**Kyun ye example?** 4 wali shaakh kat jaati hai par usme clinic nahi, isliye use ginna galat hai.

### Brute force

Har gaon ko baari se band karke poora map dobara label karo. 60000 gaon par ye billions of steps hain.

### Optimal

Har tukde par visit times aur low values wali depth-first search chalao. Search lautte waqt har subtree ke clinic gino. Gaon v band ho to koi child subtree theek tab alag tukda banta hai jab `low[child] >= tin[v]`. Baaki saare children v ke upar wale hisse se jude rehte hain. To baaki tukde me poore component ke clinic hote hain, minus kate hue, minus ek agar v me khud clinic hai. Kam se kam ek clinic wale tukde gino. Ginti 2 ya zyada ho to gaon risky hai. Yahi niyam search ke pehle gaon par bhi chalta hai, jiska baaki tukda khali hota hai.

## Code likho

Input padho, `splittingVillages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snowed-village-that-splits-the-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har cut gaon list kar dena, ya band gaon ka apna clinic baaki tukde me ginna.

**Cut vertex batata hai ki tukde bante hain; ginti batati hai ki kaunse tukde maayne rakhte hain.**
