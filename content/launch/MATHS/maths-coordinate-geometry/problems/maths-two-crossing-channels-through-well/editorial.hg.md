## Samasya

**Kuen se do perpendicular lines lagao jin par sabse zyada ped aayein.**

```text
Input   Output
7       4
0 0
1 2
-2 -4
2 -1
1 0
3 0
4 0
3 6
```

Line (1,2) par (1,2), (-2,-4) aur (3,6) hain. Uske perpendicular (2,-1) par ek aur ped hai, to 4.

## Samasya samjho

- Naali poori line hai, to dono taraf ke ped gine jaate hain.
- Dono naaliyan hamesha right angle par katti hain.
- Jawab kam se kam 1 hai.

> **Note:** Do vectors right angle par tab hote hain jab unka dot product `a·c + b·e` zero ho.

## Hal tak pahuncho

### Example 1: axes wala cross

Kuan (0,0), ped (0,2), (0,-5), (7,0) aur (2,2). Reduced lines (0,1) do baar, (1,0) ek baar aur (1,1) ek baar hain. Line (0,1) ki jodi (1,0) hai: 2 + 1 = 3. Line (1,1) ki jodi (1,-1) khali hai: 1. Jawab 3.

**Kyun ye example?** Kuen ke upar aur neeche wale ped ek hi line par hain, jo sign rule se dikhta hai.

### Brute force

Har ped se ek naali guzaro aur us par aur doosri naali par ped gino. Ye karib 900 million checks hain.

### Optimal

Kisi best jodi me koi ped hota hai, to ek naali us ped ki line hai aur doosri tay ho jaati hai. Kuen se guzarti har line ki gcd 1 aur tay sign wali ek integer direction hai, to pedon ko map me usse group karo. `(a, b)` ka perpendicular `(−b, a)` hai, kyunki `a·(−b) + b·a = 0`; uska sign bhi usi tarah theek karo. Ginti aur partner ki ginti ka sabse bada jod lo. Line apni jodi khud nahi banti, to koi ped do baar nahi ginta.

## Code likho

Input padho, `mostTrees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-crossing-channels-th-run]]

Time complexity O(n log C) hai aur extra space O(n) hai.

Aam galti: do sabse bade groups jodna, jo zaroori nahi ki right angle par katein.

**Pehle line ka form tay karo, phir partner ek lookup hai.**
