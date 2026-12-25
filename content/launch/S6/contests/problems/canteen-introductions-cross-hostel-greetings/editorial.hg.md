## Samasya

**Har parichay ke baad ek circle ke alag hostel wale students ke beech baaki salaam gino.**

```text
Input       Output
5 4         0
4 4 9 4 7   2
1 2         6
3 4         14
1 3
5 1
```

Totals 0, 2, 6 aur 14 hain. Sirf wo pairs gine jaate hain jo hostel ki boundary paar karte hain, aur har ek do baar.

## Samasya samjho

- Circle ab tak ke parichayon se bana connected group hai.
- Ek circle ke do alag hostel wale students ke beech 2 salaam bante hain.
- Dobara parichay, seedha ho ya ghuma ke, kuch nahi badalta.

> **Note:** Total 2^31 − 1 se bada ho sakta hai, isliye 64-bit number lo.

## Hal tak pahuncho

### Example 1: do mixed circles

Circle A me 3 students hain, hostels 1, 1, 2 se. Circle B me 2 students hain, hostels 2, 3 se. Jodne par 3 · 2 = 6 naye pairs bante hain. Hostel 1 sirf A me hai. Hostel 2 ka dono taraf 1 student hai, to 1 pair ek hi hostel ke andar hai. Naye cross pairs: 5, yaani 10 naye salaam.

**Kyun ye example?** Yahan shared hostel sabka hostel nahi hai, isliye dono taraf ke har common hostel ko dekhna padta hai.

### Brute force

Har parichay ke baad saare circles dobara search karke gino. Ye lagbhag m · n steps hai, limits par billions.

### Optimal

Union-find lagao. Har circle hostel se members ki ginti ka map rakhta hai. Jab circles x aur y judte hain, saare size(x) · size(y) pairs naye hain. Same hostel wale ghatao: chhote map ke har hostel ki ginti ko bade map me us hostel ki ginti se multiply karo. Phir chhota map bade me jod do. Entry hamesha kam se kam utne bade map me jaati hai, isliye kul kaam n log n ke aas paas rehta hai. Chalte pairs ka double print karo.

## Code likho

Input padho, `greetingCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-introductions-cross-ho-run]]

Time complexity O((n + m) log n) expected hai aur extra space O(n) hai.

Aam galti: size dekhe bina ek circle ko doosre me daalna. Tab naya student jab bade circle se milta hai to poora bada circle baar-baar copy hota hai.

**Jab groups judte hain aur type-wise ginti chahiye, hamesha chhoti side par chalo.**
