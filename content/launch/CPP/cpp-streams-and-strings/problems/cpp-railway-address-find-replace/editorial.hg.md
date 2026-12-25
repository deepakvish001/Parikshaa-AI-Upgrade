## Samasya

**Label mein har jagah naam kaise badlein, phir uska pin padhein aur city ka order batayein?**

```text
Input                                 Output
Delhi                                 Agra,Old Marg near Marg No 4-282001|282001|BEFORE
Road                                  Surat,Ring Marg-395002|395002|AFTER
Marg
2
Agra,Old Road near Road No 4-282001
Surat,Ring Road-395002
```

Pehle label mein `Road` do baar hai aur dono `Marg` ban jaate hain. Pin aakhri dash ke baad ka text hai, aur `Agra` dictionary mein `Delhi` se pehle hai, isliye `BEFORE`.

## Samasya samjho

- Naye text mein purana ho sakta hai, isliye search position matter karti hai.
- City pehle comma par khatam hoti hai, pin aakhri dash ke baad shuru hota hai.

> **Note:** search ko abhi likhe hue text ke andar kabhi nahi dekhna chahiye.

## Hal tak pahuncho

### Example 1: lamba naya naam

`ab ab` mein `ab` ko `xab` se badlo. `find` `0` deta hai, aur label `xab ab` banta hai. `0 + 3` se shuru karne par doosra `ab` position `4` par milta hai aur `xab xab` banta hai. Agar phir `0` se shuru karte, to `xab` ke andar wala `ab` milta aur label hamesha badhta rehta.

**Kyun ye example?** kood naye text ki length jitni honi chahiye.

### Brute force

Label par ek ek position chalo. Agar `from` yahan se shuru hota hai to naye string mein `to` copy karo aur `from` chhod do; warna ek character copy karo. Ye sahi hai aur rule saaf dikhata hai, par searching string class khud kar sakti hai.

### Optimal

`find` se pehli position lo, phir `replace`, phir `p + to.size()` se dobara `find`, jab tak `string::npos` na aaye. Pin ke liye `rfind('-')` ke baad ka `substr` `stoi` ko do, jo shuru ke zero hata deta hai. City ke liye pehle comma tak `substr` lo aur `compare` call karo: zero se kam, zero se zyada ya zero.

## Code likho

Input padho, `fixAddress` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L^2) hai aur extra space O(L) hai.

Aam galti: `compare(home) == -1` check karna. Function sirf sign ka vaada karta hai, `-1` value ka nahi.

**Jo likha uske aage badho, aur `compare` se sirf sign poochho.**
