## Samasya

**Queue ko aise batches me kaatne ke tarike gino jo apne pehle aur aakhri job ka rule maanein.**

```text
Input     Output
4         6
1 2 1 1
4 4 4 4
```

Job 2 se shuru hone wale batch me kam se kam 2 jobs chahiye. Baaki jobs akele reh sakte hain, to 6 cuts bachte hain.

## Samasya samjho

- `a[i]` tabhi matter karta hai jab job `i` batch kholta hai.
- `b[i]` tabhi matter karta hai jab job `i` batch band karta hai.
- Ginti 0 bhi ho sakti hai aur bahut badi bhi, isliye prime se modulo lete hain.

> **Note:** Dono rules batch ke do alag siron ko dekhte hain. Isi se hum unhe ek ek karke sambhaal paate hain.

## Hal tak pahuncho

### Example 1: teen jobs aur ek bhaari opener

`a = 1, 3, 1` aur `b = 3, 3, 3` lo. Job 2 se batch ko 3 jobs chahiye, jo hain hi nahi. To job 2 kabhi batch nahi kholta. Bache cuts `[123]` aur `[12][3]` hain.

**Kyun ye example?** Ek cut point kabhi usable nahi banta. Saari pichhli values par seedha window use galti se gin leta.

### Brute force

Cuts ki saari sets try karo, yaani 2 ki power n. Saare pichhle cut points wala simple DP bhi 60000 jobs par karib 1.8 billion steps leta hai.

### Optimal

`ways[i]` pehle `i` jobs ki ginti hai. Aakhri batch kisi cut `j` ke baad shuru hota hai. Use `j ≥ i − b[i]` chahiye, jo range hai, aur `i ≥ j + a[j+1]`, jo shuru hone ka time hai. Ye time sirf `j` par depend karta hai. To `j` ko us time ki waiting list me daalo. `i` wahan pahunche to `ways[j]` Fenwick tree me jodo. Phir `ways[i]` ek range sum hai. Cut point kabhi hatta nahi, kyunki batch sirf lamba hota hai.

## Code likho

Input padho, `countBatchings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:press-batches-first-and-last-j-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `ways[j]` ko pata chalte hi tree me daal dena, jisse minimum ignore ho jaata hai.

**Jab candidate ek tay time par valid banta hai, to use usi time par jodo.**
