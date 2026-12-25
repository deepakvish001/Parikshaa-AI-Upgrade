## Samasya

**Har filing order ke liye chune hue edition me p se aage pehla khaali box dhoondo.**

```text
Input   Output
5 6     2
1 0 2   3
1 1 2   2
1 0 2   1
2 2 2   4
1 4 1
1 2 2
```

Order 1 aur 3 dono edition 0 se shuru hote hain aur dono ko box 2 milta hai, kyunki editions ek doosre ko nahi chhedte.

## Samasya samjho

- Order `i` hamesha edition `i` banata hai, tab bhi jab kuch na badle.
- `v` koi bhi purana edition ho sakta hai, to history ek tree hai.
- `n` bahut bada hai, par sirf wahi boxes bhar sakte hain jinhe kisi order ne chhua.

> **Note:** Ek array ko badal kar kram se undo karna kaam nahi aata, kyunki agla order kisi bhi edition par ja sakta hai.

## Hal tak pahuncho

### Example 1: do branches

4 boxes lo. Order 1 edition 0 par p = 3 se file rakhta hai aur box 3 pata hai. Order 2 edition 1 par p = 3 se box 4 pata hai. Order 3 phir edition 1 par p = 3 se chalta hai aur use bhi box 4 milta hai.

**Kyun ye example?** Order 2 aur 3 dikhate hain ki ek branch ka badlav doosri me nahi dikhta.

### Brute force

Edition v ki history dobara chalakar bhare boxes nikaalo, phir p, p+1 aage aazmao. 40000 orders ki line me ye karib 800 million steps hai.

### Optimal

Segment tree ka node rakhta hai ki uske neeche kitne box bhare hain. Jo node kabhi bana hi nahi, uski ginti 0 hai. Ek badlav sirf ek raaste ke nodes copy karta hai, karib 30, aur baaki children share hote hain. Dhoondne ke liye `p` ki taraf chalo aur sabse gehra right child yaad rakho jisme jagah ho. Agar box `p` bhara hai, to us child me utro, aur jab tak left aadha bhara na ho, left jao.

## Code likho

Input padho, `freeBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:archive-first-empty-record-box-run]]

Time complexity O(q log n) hai aur extra space O(q log n) hai.

Aam galti: ek hi tree rakhkar use jagah par badalna, jisse purana edition kho jaata hai.

**Version bas ek root hai; badlav bas ek naya raasta.**
