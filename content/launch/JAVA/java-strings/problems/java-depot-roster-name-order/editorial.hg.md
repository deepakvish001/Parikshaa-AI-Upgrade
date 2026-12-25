## Samasya

**Naamon ko dictionary order mein kaise rakhein, pehle case ko ignore karke aur sirf tie todne ke liye use karke?**

```text
Input    Output
3        2
__ravi   Meena | ravi
Meena_   -37
ravi
```

Strip ke baad dono `ravi` parchiyan barabar hain, isliye do entries hain. `Meena` pehle aata hai kyunki `m`, `r` se pehle hai. Aakhri line likhe hue naam compare karti hai, isliye `M` (77) aur `r` (114) lagte hain.

## Samasya samjho

- `compareTo` ek number lautata hai, sirf `-1`, `0` ya `1` nahi.
- Comparator `0` de to `TreeSet` do naamon ko ek maanta hai.

> **Note:** har capital letter ka code har small letter se chhota hota hai.

## Hal tak pahuncho

### Example 1: ek naam ki teen spellings

`Om`, `OM` aur `oz` lo. Small letters mein ye `om`, `om` aur `oz` hain. `om` aur `oz` doosre letter par alag hain, isliye om ke dono roop pehle aate hain. `OM` aur `Om` ke small roop `0` dete hain, to likhe hue roop faisla karte hain: doosre letter par `M` (77), `m` (109) se chhota hai, isliye `OM` pehle aata hai. Order hai `OM`, `Om`, `oz`.

**Kyun ye example?** pehla rule alag words ke beech faisla karta hai, aur doosra sirf ek hi word ki spellings ke beech.

### Brute force

Ek saadi list rakho. Har naye naam ke liye list par chalo aur letter by letter compare karo jab tak uski jagah ya barabar entry na mile. Ye sahi hai par `n * n` tak comparisons lagte hain, yahan chaalis lakh.

### Optimal

Har naam par `strip()` lagao. Comparator mein pehle lower case roop `compareTo` se compare karo. Wo `0` nahi hai to wahi lautao. Warna `a.compareTo(b)` lautao. `TreeSet` naamon ko aate hi order mein rakhta hai, aur `String.join` unke beech separator lagata hai, siron par nahi.

## Code likho

Ek `RosterOrder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L * log n) hai aur extra space O(n * L) hai.

Aam galti: sirf ignore case wala result lautana, jisse `Ravi` aur `ravi` ek entry ban jaate hain.

**Comparator `0` sirf unke liye de jinhe tum sach mein ek maanna chahte ho.**
