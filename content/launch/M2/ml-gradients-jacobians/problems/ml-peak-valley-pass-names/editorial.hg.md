## Samasya

**Har point ka naam uske slopes se aur uske average Hessian ke eigenvalues ke signs se batao.**

```text
Input   Output
1       valley 1.000000 3.000000
3 2     pass -2.000000 4.000000
0 0     moving -3.000000 -1.000000
2 1
1 2
0 0
1 4
2 1
0.5 0
-1 0
0 -3
```

Doosra table diagonal se ghaati lagta hai, par uske average (1, 3; 3, 1) ke eigenvalues -2 aur 4 hain, isliye zameen ek tirchhi line par girti hai.

## Samasya samjho

- Jis point par slope hai wo `moving` hai, uske mod chahe jaise hon.
- Transpose ke saath average sabse pehle aata hai.
- `flat` ka matlab samtal zameen nahi; matlab ye ki second derivatives se pata nahi chalta.

> **Note:** Zyada dimensions mein zero gradient wale zyada tar points darre hote hain, kyunki baaki do ke liye saare sign ek jaise chahiye.

## Hal tak pahuncho

### Example 1: teen directions, mod 3, -1 aur -2

Determinant 6 hai, positive, aur pehla kona 3 hai, positive. Do directions wala rule ghaati kahega. Sabse chhota eigenvalue -2 hai aur sabse bada 3: ye darra hai.

**Kyun ye example?** Do minus sign determinant mein kat jaate hain, aur dono chhup jaate hain.

### Brute force

Har table ko rotations se ghumao jab tak sirf diagonal na bache. Ye sahi hai par hazaaron tables ke liye bahut dheema.

### Optimal

Eigenvector ke saath zameen theek uske eigenvalue jitni mudti hai, aur baaki har direction inhi mods ka mix hai. Isliye sabse chhota aur sabse bada hi sab tay karte hain. Poore stack ka transpose ke saath average lo, ek baar sorted eigenvalues maango, aur array rules se diye hue kram mein shabd chuno.

## Code likho

Input padho, `name_points` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k·d³) hai aur extra space O(k·d²) hai.

Aam galti: Diagonal se sign padhna. Wo sirf axes ke saath dekhta hai, aur darra unke beech ho sakta hai.

**Do eigenvalues kaafi hain: sabse neeche wala aur sabse upar wala.**
