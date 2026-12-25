## Samasya

**Heights `1..n` ke orders gino jinke dono siron par chhote stools hain aur har height ka ek chaha hua role hai.**

```text
Input   Output
4       8
VSPP
```

Dip ek block kholta hai, slope chaar sides me se ek chunta hai aur ek peak do gaps me se ek.

## Samasya samjho

- Role dancer ke do padosiyon par depend karta hai.
- Stools chhote padosi ginte jaate hain.
- `?` teeno roles allow karta hai.

> **Note:** Role height ke liye diya hai, line ki position ke liye nahi.

## Hal tak pahuncho

### Example 1: har role kya karta hai

Maan lo dono stool blocks ke beech ek free block hai. Dip 2 gaps me se ek me naya block kholta hai. Slope 4 khuli sides me se ek se chipakta hai. Peak 2 gaps me se ek me do padosi blocks jodta hai.

**Kyun ye example?** Isse dikhta hai ki `c + 1`, `2c + 2` aur `c + 1` kahan se aate hain.

### Brute force

Saare `n!` orders try karo aur har ek check karo.

### Optimal

Dancers chhote se lambe rakho. Jab dancer rakha jaata hai, to jo padosi pehle se hai wo chhota hai, aur baad me aane wala lamba. To dip ka koi rakha padosi nahi, wo naya block banata hai. Slope ka ek hai, wo block badhata hai. Peak ke do hain, wo blocks jodta hai. Sirf stools se door wale blocks ki ginti `c` maayne rakhti hai. Dip ke `c + 1` gaps hain aur `c + 1` banta hai. Slope ki `2c + 2` sides hain aur `c` wahi rehta hai. Peak ke `c + 1` jode hain aur `c − 1` banta hai. `c = 0` par peak stool blocks jodta hai, to sirf sabse lamba dancer ye kar sakta hai.

## Code likho

Input padho, `countLineups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heights-roles-peak-dip-slope-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: Saare dancers rakhne se pehle line band kar dena.

**Value ke kram me insert karo aur yaad rakho permutation kitne tukdon me hai.**
