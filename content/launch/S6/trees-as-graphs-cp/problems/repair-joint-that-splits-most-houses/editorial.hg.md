## Samasya

**Wo joint dhoondho jise hatane se sabse zyada ghar-pairs alag hote hain.**

```text
Input         Output
6             2 7
1 0 1 1 1 1
1 2
2 3
2 4
4 5
4 6
```

Joint 2 hatane par 5 gharon me se 1, 1 aur 3 wale tukde bachte hain. Saare pairs 10, bache pairs 3, to 7 alag.

## Samasya samjho

- Sirf ghar-pairs ginte hain, aur band joint wale pairs kabhi nahi.
- Joint hatane par har padosi ke liye ek tukda banta hai.
- Agar kabhi kuch alag nahi hota to jawab `1 0` hai.

> **Note:** Joint ke upar wala tukda uske subtree ke bahar ka sab kuch hai.

## Hal tak pahuncho

### Example 1: teen arms wala junction

Teen arms wala junction lo, har arm ke sire par ek ghar. Junction hatane par teen akele ghar bachte hain. 3 pairs the aur koi nahi bacha, to 3 alag. Ghar hatane se kuch alag nahi hota.

**Kyun ye example?** Isse dikhta hai ki best joint ghar hona zaroori nahi.

### Brute force

Har joint baari baari hatao, har bache tukde me flood karo aur gino. Ye lagbhag n square steps hai, 40000 joints par ek arab se zyada.

### Optimal

Reverse breadth-first pass se har subtree ke ghar gino. Joint `x` ke liye `left` hai `x` ke alawa ghar, aur `upper` hai subtree ke bahar ke ghar. Alag pairs `C(left,2) - C(upper,2)` minus children ke `C(h,2)` ka jod. Ye jod saath saath upar le jao.

## Code likho

Input padho, `worstJoint` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-joint-that-splits-most-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 32-bit numbers lena, ya hataye gaye ghar wale pairs ginna.

**Saare pairs gino, phir jo bach gaye unhe ghatao.**
