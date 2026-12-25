## Samasya

**Saari saris ek ring me rakho: chhoone wale border colour same aur padosi fabric alag.**

```text
Input   Output
3 6     1 3 4 2 6 5
1 2 1
1 2 2
2 3 3
2 3 1
3 1 2
3 1 3
```

Colours 1, 2 aur 3 ek dohra triangle banate hain, aur har colour par chaar sire hain jinme koi fabric do se zyada nahi. To chhe ka ring hota hai. Sample 2 me ek colour par fabric 1 ke do sire hain, jinhe chhoona padega.

## Samasya samjho

- Colours points hain aur saris unke beech ki lines.
- Ring ek band walk hai jo har line ek baar use karti hai.
- Fabric ka niyam kisi point par ek ke baad ek aane wali do lines ke liye hai.

> **Note:** Har colour par ring ki har visit do sire leti hai. To siron ki ginti even ho, aur koi fabric unme aadhe se zyada na ho.

## Hal tak pahuncho

### Example 1: ek colour par do chhote rings

Colour 1 par fabric 1 aur 2 wali saris A aur B colour 2 tak jaati hain, aur fabric 1 aur 2 wali C aur D colour 3 tak. Jodi banane par ring A-B aur ring C-D milte hain. Wo colour 1 par milte hain. A ko D (fabric 1 aur 2) aur B ko C (fabric 2 aur 1) ke saath jodo. Ab ek hi ring hai: A, B, C, D.

**Kyun ye example?** A ko C se jodne par fabric 1 wali do saris saath aa jaatin, isliye doosra swap chahiye.

### Brute force

Walk ko ek-ek sari badhao aur phansne par peeche jao. Ye exponential hai.

### Optimal

Har colour ke siron ko fabric se sort karo aur sire i ko sire i + d/2 ke saath jodo. Koi fabric aadhe se zyada nahi, to partners alag hote hain; kisi jodi me na ho to jawab -1 hai. Ye partners saris ko band rings me baantte hain. Do rings ek colour se guzrein to ek ki jodi (a, b) aur doosre ki (c, d) lo. a-c aur b-d, ya a-d aur b-c, dono rings mila dete hain, aur do me se kam se kam ek fabric alag rakhta hai. Rings ko union-find se track karo. Aakhir me ek se zyada ring bache to display connected nahi hai.

## Code likho

Input padho, `borderRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-border-ring-no-fabric-rep-run]]

Time complexity O((n + m) α) hai aur extra space O(n + m) hai.

Aam galti: rings jodte waqt swap ke baad fabrics check na karna.

**Pehle har point par local niyam poora karo, phir loops ko sil do.**
