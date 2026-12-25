## Samasya

**Ek jaisi rotiyan baantne ke tareeke gino jab har insaan ka floor aur ceiling ho.**

```text
Input           Output
7 10 1          7
1 0 2 0 0 1 0
```

Sample 1 me 6 extra rotiyan hain aur har insaan zyada se zyada 1 leta hai, to lene wale chune jaate hain: 7 tareeke.

## Samasya samjho

- Pehle floors `l[i]` tay ho jaate hain; sirf extra free hai.
- Ceiling ki chaudai `c` sabke liye ek hai.
- Rotiyan ek jaisi hain, to sirf amounts matter karte hain.

> **Note:** Stars and bars: `T` ek jaisi cheezein `n` logon me baantne ke liye `T` stars aur `n − 1` bars rakho. Tareeke `C(T + n − 1, n − 1)`.

## Hal tak pahuncho

### Example 1: chhoti ceiling

3 logon me 4 extra rotiyan, har ek ko max 2. Saare baantne: C(6,2) = 15. Ek chune insaan ke paas 3 ya zyada: 3 · C(3,2) = 9. Aise do log ke liye 6 chahiye, namumkin. Jawab 6.

**Kyun ye example?** Isme pehla ghatav dikhta hai aur ye bhi ki agla term kab rukta hai.

### Brute force

Har insaan ke liye table bharo, 0 se c tak har extra aazmao. 100000 logon par bekaar.

### Optimal

`T = S − sum l` lo. `T < 0` ya `T > n·c` ho to jawab 0. Warna "insaan i ko c se zyada" wali shart inclusion-exclusion se hatao: aise `j` log tay karo, unhe pehle `c+1` de do, baaki free baanto. Jis baantne me `m` log ceiling paar hain wo `Σ (−1)^j C(m,j)` baar gina jaata hai, jo `m = 0` par 1 aur `m ≥ 1` par 0 hai. To sirf sahi baantne bachte hain.

## Code likho

Input padho, `rotiPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-rotis-same-spread-run]]

Time complexity O(n + T) hai aur extra space O(n + T) hai.

Aam galti: sirf ek insaan wala case ghatana, jisse do paar wale do baar ghat jaate hain.

**Dono taraf ki bounds matlab ek shift aur kuch signs.**
