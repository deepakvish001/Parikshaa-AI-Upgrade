## Samasya

**Har typed text ke liye un boards ko gino jinka naam us se shuru hota hai.**

```text
Input      Output
3 4        2
rampur     3
ramnagar   1
raipur     0
ram
ra
raipur
pur
```

`rampur` aur `ramnagar`, `ram` se shuru hote hain, isliye pehla jawab 2 hai. Teeno naam `ra` se shuru hote hain, to doosra 3 hai.

## Samasya samjho

- List ki har line ek board hai, chahe naam dobara aaye.
- Typed text ke barabar naam bhi us se shuru hota hai.
- Jawab 0 bhi ho sakta hai.

> **Note:** Typed text ko sirf naam ki shuruaat me milana hai, beech me nahi.

## Hal tak pahuncho

### Example 1: aise naam jinke pehle letters saajhe hain

Naam `goa`, `gonda` aur `gaya` lo. Node `g` se 3 naam guzarte hain, aur node `go` se 2. To typed text `go` ko 2 milta hai, aur `ga` ko 1. `gu` ka koi node nahi, isliye jawab 0 hai.

**Kyun ye example?** Teeno naam alag depth par alag hote hain, isliye har node ka apna number hai.

### Brute force

30000 typed texts me se har ek ke liye saare 30000 naam check karo. Ye 90 crore checks hain, bahut slow.

### Optimal

Trie banao: naam ki har alag shuruaat ke liye ek node. Naam insert karte waqt letter-letter chalo, node na ho to banao, aur jis node par pahuncho uske counter me 1 jodo. Typed text ke letters par chalo. Koi letter na mile to 0 print karo. Warna aakhri node ka counter print karo. Poora kaam input ke har letter par ek step hai.

## Code likho

Input padho, `countStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-boards-count-typed-sta-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: sirf wo naam ginna jo bilkul typed text hain. Counter raaste ke har node par rakhna hai, sirf aakhri par nahi.

**Har trie node par counter ho to "kitne isse shuru hote hain" ek walk me mil jaata hai.**
