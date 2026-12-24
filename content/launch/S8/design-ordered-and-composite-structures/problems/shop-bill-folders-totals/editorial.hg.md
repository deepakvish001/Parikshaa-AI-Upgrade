## Samasya

**Bills folders me rakho aur kisi bhi path ke neeche ka total batao, move ke baad bhi.**

```text
Input             Output
7                 1
S /a/may/x 30     1
S /a/may/y 12     1
S /b/z 5          42
T /a              1
M /a/may /b/may   0
T /a              47
T /b
```

`/a/may` ke do bills `/a` ko 42 dete hain. `may` ko `/b` me le jaane par 42 saath jaata hai, to `/b` 47 dikhata hai.

## Samasya samjho

- Path root se naamon ki chain hai.
- Bill ke andar kuch nahi hota.
- Move path badalta hai, amount nahi.

> **Note:** Total 2·10^10 tak ja sakta hai, jo 32 bits me nahi aata.

## Hal tak pahuncho

### Example 1: do folders ke beech ek bill

`/p/q/r` par 8 save karo: root, p, q, r sab me 8. `/s/t` par 1 save karke s banao. `/p/q` ko `/s/q` par le jao: p 0, s 9, root 9 hi.

**Kyun ye example?** Root dono taraf ka ancestor hai, to wahi sum pehle ghatta aur phir judta hai.

### Brute force

Saare bill paths rakho aur har sawaal par diye prefix wale jodo. 10000 bills aur 10000 sawaal par 10 karod string checks.

### Optimal

Har node apna type, children aur neeche ka sum rakhta hai. Save pehle niyam check karta hai, phir path par `amount - old` jodta hai. Total ek node padhta hai. Move chaar sharten dekhta hai, node alag karta hai, purane ancestors se sum ghatata hai, jodta hai aur naye me sum daalta hai.

## Code likho

Ek `BillFolders` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-bill-folders-totals-run]]

Time complexity O(L) for each operation, L is the number of names in the path hai aur extra space O(total path length) hai.

Aam galti: move ke baad sirf seedha parent update karna, ya save allowed hai ye jaane bina folders bana dena.

**Har sawaal ka jawab node me rakho aur sirf badla hua path update karo.**
