## Samasya

**Belts ka aisa kram chuno ki found times ka weighted sum sabse chhota ho.**

```text
Input   Output
3       51
0 3 5
0 1 1
1 1
1 5
```

Junction 2 me kul 3 seconds lagte hain aur weight 3 hai. Junction 3 me 11 seconds aur weight 5. Isliye 2 pehle jaata hai aur sum 51 hai.

## Samasya samjho

- `weight` cases ki ginti hai, isliye sum ek total hai aur integer rehta hai.
- Branch chhodne se pehle poori check hoti hai.
- Wapas chalna baad wali har branch ko der karata hai, khud us branch ko nahi.

> **Note:** Branch ek block hai, isliye alag junctions ke kram ek doosre ko nahi chhedte.

## Hal tak pahuncho

### Example 1: teen branches

Leaf branches lo jinke round trip time aur weight (4, 2), (3, 3) aur (10, 1) hain. Ratios 2, 1 aur 10 hain. Kram doosri, pehli, teesri: tez aur bhaari jagah pehle, dheemi aur halki aakhir me.

**Kyun ye example?** Isse dikhta hai ki na sirf time faisla karta hai, na sirf weight.

### Brute force

Har junction par saare kram aazmana factorial jaisa badhta hai. 40000 belts wale junction par ye namumkin hai.

### Optimal

Aakhri junction se pehle ki taraf chalo, kyunki parent ka number chhota hai. Har branch ka weight W, duration D aur andar ka sum rakho. X ko Y se pehle rakhkar compare karo: fark sirf itna hai ki Y ko X ka T rukna padta hai ya X ko Y ka, jahan T matlab D aur dono taraf ka chalna. To X pehle jab T(X) × W(Y) chhota ho. Sort karo, phir har branch ko ab tak ke time ke saath jodo.

## Code likho

Input padho, `leastTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:find-the-lost-bag-belt-tree-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: weight se sort karna, ya T me sirf neeche jaane ka time lena.

**Blocks ka kram nikaalne ke liye do padosi badlo aur dekho kaun kise kitna rukwata hai.**
