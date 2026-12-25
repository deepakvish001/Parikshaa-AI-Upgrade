## Samasya

**Boriyan bagal wali dukaanon ke beech sabse kam cost me le jao, taaki har dukaan apni limits ke andar aa jaaye.**

```text
Input       Output
5           4
6 0 1 4 2
1 2 1 1 2
3 3 2 3 3
1 2 1 1
2 1 2 3
```

Dukaan 1 se 3 boriyan jaani hain: 3 rupaye. Dukaan 4 se ek: right me 1 rupaya. Total 4 hai.

## Samasya samjho

- `P[i]` shaam ko pehli `i` dukaanon ki boriyon ki ginti hai.
- Road `i` par theek utni boriyan jaati hain jitna uske left ke abhi ke stock aur `P[i]` ka farak hai.
- Agar total limits ke sum ke bahar ho, to `-1` print karo.

> **Note:** Porters ka kram maayne nahi rakhta. Har road par sirf net flow ka paisa lagta hai.

## Hal tak pahuncho

### Example 1: teen dukaanein

Stock 4, 0, 0, har dukaan ke paas ant me 1 ya 2, saare roads ka cost 1. To `P[1]` zyada se zyada 2 hai aur road 1 ka cost 2 ya zyada. `P[2]` ko 2 ya 3 hona hai, kyunki dukaan 3 ko 1 ya 2 chahiye. `P[2] = 3` par road 2 ka cost 1 hai. Total 3 hai.

**Kyun ye example?** Aakhri value `P[3] = 4` pata hai. Wo aakhri road par ek bori bhejti hai, jabki pehle wala koi use nahi maangta.

### Brute force

`P[i]` ki har possible value par table. 50 million boriyon par ye bahut badi hai.

### Optimal

Best cost `P[i]` ka convex function hai. Uske bend points do heaps me rakho, minimum ke left aur right. Nayi dukaan left heap ko `low` se aur right heap ko `high` se shift karti hai. Road ek girta hua aur ek badhta hua hissa jodta hai, aur slope ke tukde heaps ke beech jaate hain. Shuruaat ek point hai, isliye dono heaps 0 par ek kabhi khatam na hone wale tukde se shuru hote hain. Ant me minimum aur total ke beech ke tukde jodo.

## Code likho

Input padho, `cheapestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chilli-sacks-bazaar-street-run]]

Time complexity O(n log n), each road moves at most 20 pieces hai aur extra space O(n) hai.

Aam galti: function ka minimum print karna. Gali me saari boriyan abhi bhi honi chahiye.

**Jab cheezein ek line me behti hain, to prefix sums hi variables hain.**
