## Samasya

**Wo regions gino jinhe beams bahar se band kar deti hain.**

```text
Input     Output
4         1
0 0 4 0
0 3 4 3
0 0 0 3
4 0 4 3
```

Chaar kone 4 meetings dete hain. Pehli teen naye groups jodti hain aur chauthi rectangle band karti hai, to jawab 1.

## Samasya samjho

- Meetings sirf horizontal aur vertical beam ke beech hoti hain.
- Sire par milna bhi meeting hai.
- Group un beams ka set hai jo meetings ke raaste judi hain.

> **Note:** Meetings aur beam ke siron ko corners maano. Jis beam par k points hain wo k - 1 lines deti hai, to lines minus corners, meetings minus n hota hai.

## Hal tak pahuncho

### Example 1: do danton wali seedhi

Do khambe aur do dande 4 meetings dete hain. Chaaron beams ek group banati hain, jisme 3 merges lage. Isliye dandon ke beech 4 - 3 = 1 tukda hai.

**Kyun ye example?** Isse dikhta hai ki ek group ke andar har extra meeting theek ek naya tukda band karti hai.

### Brute force

Sab kuchh compressed grid par banao aur khali cells flood karo. Grid me 2 billion cells tak ho sakte hain.

### Optimal

Euler formula se tukde meetings minus n plus groups hain, jo meetings minus safal merges ke barabar hai. x par sweep karo. Active horizontal beams ko height wale segment tree me rakho, har node me ginti ke saath. Vertical beam apni range ki ginti jodti hai aur un groups ko merge karti hai. Jab node ke neeche ki saari beams ek group me hon, wahan group likh do aur ruk jao, to dobara merge sasta rehta hai. Same x par beams verticals se pehle jodo aur baad me hatao.

## Code likho

Input padho, `sealedPatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:laser-beams-that-seal-floor-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki alag-alag drawings ke liye formula me alag term chahiye.

**Drawing ke regions ke liye area mat dekho, corners, lines aur groups gino.**
