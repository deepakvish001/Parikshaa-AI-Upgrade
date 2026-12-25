## Samasya

**Pehle `t` breakdowns ke baad `len` length ke crate ki jagah gino.**

```text
Input   Output
7 2 4   5
3 6     2
2 1     1
2 2     1
1 4
0 7
```

Rollers 3 aur 6 kharab hone par runs ki lengths 2, 2 aur 1 hain. Length 2 ke crate ko har length 2 wale run me ek jagah milti hai, to 2 jagah.

## Samasya samjho

- Chalte rollers alag-alag runs banate hain.
- `s` rollers ka run `s ≥ len` ho to `s - len + 1` jagah deta hai, warna zero.
- Saare sawaal pehle se pata hain, to kisi bhi order me jawab de sakte hain.

> **Note:** Jagah overlap karti hain, to 4 ke run me length 2 ke liye 3 jagah hain.

## Hal tak pahuncho

### Example 1: ek repair do runs jodta hai

7 rollers lo aur roller 4 kharab. Runs 3 aur 3 hain, to length 3 ke crate ko 2 jagah. Roller 4 theek karo: 7 ka ek run, to 5 jagah.

**Kyun ye example?** Runs judne par aisi jagah banti hain jo kisi ek run me nahi thi.

### Brute force

Har sawaal par line par chalo. 40000 sawaal aur 60000 rollers me ye 2 billion se zyada steps hai.

### Optimal

`s ≥ len` wale runs par `s - len + 1` ka jod `S - (len - 1)·C` hai, jahan `C` unki ginti aur `S` unki kul length hai. Sawaalon ko `t` se sort karo, bada pehle, aur shuru me saare kharab rollers kharab rakho. Time me peechhe jaane ke liye ek roller theek karo aur union-find me use chalte padosiyon se jodo. Har purana run trees se hatao aur naya jodo. Run length par do Fenwick trees ginti aur kul length rakhte hain, to `C` aur `S` ek prefix query se milte hain.

## Code likho

Input padho, `countPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:broken-rollers-places-for-a-cr-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: do runs jodte waqt ek purana run hataana bhool jaana.

**Jab hataana mushkil ho, to time ulta padho aur sirf jodo.**
