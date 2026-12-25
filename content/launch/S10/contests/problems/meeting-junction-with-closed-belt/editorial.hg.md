## Samasya

**Ek branch jiski ek sub-branch hata di gayi ho, uske liye wo junction batao jahan sab parcels sabse kam belt moves me ikattha hon.**

```text
Input           Output
7 4             1
1 1 2 2 3 3     2
0 1 0 2 2 4 1   6
1 0             6
1 6
3 0
1 2
```

Junction 1 ke dono taraf 5 parcels hain, to neeche jaane se kuch nahi milta. Junction 6 band karne par 6 parcels bachte hain, jinme 5 junction 2 ke neeche hain.

## Samasya samjho

- Meeting point junction se child par le jaane par cost, total me se child branch ke parcels ka do guna ghata kar badalti hai.
- Isliye tabhi neeche jao jab child ke paas aadhe se zyada hon.
- `par[i] < i` hone se sizes aur depth-first order bina recursion ke ban jaate hain.

> **Note:** Band branch uske upar wali har branch ke parcels bhi kam karti hai, v tak.

## Hal tak pahuncho

### Example 1: ek chhoti line

Junctions 1, 2, 3 ki line lo, parcels 2, 0 aur 3. Total 5. Junction 2 ke paas 3 hain, aadhe se zyada, aur junction 3 ke paas bhi 3, to meeting junction 3 hai. Junction 3 band karo to sirf junction 1 ke 2 parcels bachte hain.

**Kyun ye example?** Ek branch band karne par jawab doosre chhor par chala jaata hai, isliye upar wale weights ghatane zaroori hain.

### Brute force

Har sawaal me har junction try karo aur saari dooriyan naapo. 30000 junctions aur sawaalon par ye bahut slow hai.

### Optimal

Chahiye wo sabse gehra junction jiske gine gaye parcels aadhe se zyada hon. Depth-first order me har branch ek segment hai, to prefix sums se parcels milte hain. Band branch ek segment hai jise chhodna hai. Gine gaye beech wala parcel us branch ke andar hota hai. Binary search se uska junction nikaalo, phir binary lifting se pehle aadhe-se-zyada wale junction tak chadho.

## Code likho

Input padho, `meetingJunctions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meeting-junction-with-closed-b-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: band parcels sirf total se ghatana, band junction ke upar wali branches se nahi.

**Aadhe se zyada weight best meeting point tay karta hai, aur beech wala element use dhoond leta hai.**
