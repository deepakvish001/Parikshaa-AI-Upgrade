## Samasya

**Jo do jawab abhi aaye nahi, un par hone wala kaam bina wait kiye kaise bataate ho?**

```text
Input    Output
2        L wait
20 2 D   LPFS due 25
9 4 C    P wait
         PLFS clear
```

Din pehle aate hain, to sirf `late` chal sakta hai aur slip taiyaar nahi. Phir category aane par `perDay`, `fine` aur `print` chalte hain.

## Samasya samjho

- Step apna input milte hi chalta hai, sab kuch milne par nahi.
- `fine` ke liye matter karta hai ki kaunsa argument kaunsa hai.
- Koi jawab aane se pehle hi `slip` ko lautna hai.

> **Note:** letters order dikhate hain, isliye har step theek apne input par laga ho.

## Hal tak pahuncho

### Example 1: category pehle

18 din aur category 3 lo, category pehle. `perDay` turant chalta hai aur 7 deta hai; combined future abhi rukta hai. Phir din aate hain: `late` 4 deta hai, `fine` 4 late din 7 rupaye par, pehla muft, dekh kar 21 deta hai, aur `print` `due 21` banata hai. Letters `P`, phir `PLFS`.

**Kyun ye example?** isse dikhta hai ki aane ka order log badalta hai, paisa nahi.

### Brute force

Dono futures par `join()` call karo aur chaaron steps line se karo. Paisa sahi aata hai, par caller block ho jaata hai, aur yahan caller hi futures complete karne wala hai, to kuch hota hi nahi.

### Optimal

`days.thenApply(desk::late)` aur `category.thenApply(desk::perDay)` do naye futures dete hain. Pehle par `thenCombine`, doosre ke saath, `desk::fine` ko pehle late din aur phir price deta hai. Aakhri `thenApply(desk::print)` text deta hai. `Async` ke bina har step usi thread par chalta hai jisne input complete kiya.

## Code likho

Ek `Slips` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per request hai aur extra space O(1) hai.

Aam galti: ulti taraf se combine karna, jisse `fine` ke dono numbers badal jaate hain.

**Value ke saath kya karna hai batao, uska wait mat karo.**
