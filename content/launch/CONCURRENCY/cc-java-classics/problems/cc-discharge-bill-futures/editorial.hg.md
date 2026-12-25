## Samasya

**Nirbhar aur alag asynchronous jawab kaise jodein ki har failure sahi report ho aur kuch block na ho?**

```text
Input           Output
2 6             asked record 2 insurance 2 bill 0
record 1 ok 7   wait
bill 1 ok 900   wait
ins 1 ok 200    patient 1: pay 700
record 2 ok 3   wait
ins 2 ok 50     wait
bill 2 ok 40    patient 2: pay 0
                paid 2 failed 0 total 700
```

Patient 1 ki line ko teeno jawab chahiye, to wo insurance ke saath aati hai: 900 − 200. Patient 2 ka cover bill se zyada hai, to `pay 0`, aur phir `allOf` summary chalne deta hai.

## Samasya samjho

- Record aur insurance kisi bhi jawab se pehle pooche jaate hain.
- Bill sirf us stage ke andar se pooch sakte hain jiske paas ward code ho.

> **Note:** jawab kisi bhi order mein aate hain, to ye maan kar mat chalo ki aakhri kaun hoga.

## Hal tak pahuncho

### Example 1: kho gaya record

Patient 1: insurance `ok 30` deta hai aur kuch print nahi hota, kyunki chain abhi khuli hai. Phir record `lost` se fail hota hai. `handle` stage ise `no record: lost` text bana deta hai, bill poochhe bina. Ab `thenCombine` ke paas dono taraf hain aur line complete hoti hai.

**Kyun ye example?** failure usi step par ek aam value ban gayi jahan hui thi.

### Brute force

Record, phir bill, phir insurance par `join` seedha code jaisa lagta hai, par `join` us jawab ka wait karta hai jo tumhare method ke return ke baad hi aata hai, to program atak jaata hai.

### Optimal

`insurance` turant poocho aur `exceptionally` se uski failure ko 0 bana do. `record` poocho, aur `handle` stage mein ya to failed text banao ya bill poochkar uski failure sambhalo; `thenCompose` future ke andar wale future ko seedha kar deta hai. Dono taraf ko `thenCombine` se jodo. Summary ke liye `allOf` har line ke baad complete hota hai, aur wahan `join` safe hai. Message padhne se pehle `CompletionException` kholo.

## Code likho

Input padho, `line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) hai aur extra space O(p) hai.

Aam galti: ant mein ek `exceptionally`, jo bata nahi sakta ki kaunsa step fail hua aur jise lipta hua message milta hai.

**Failure ko wahin sambhalo jahan abhi pata ho ki kya fail hua.**
