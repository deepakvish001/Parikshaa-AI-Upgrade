## Samasya

**Commands follow karo aur batao kitne kamron me packet hai aur trolley kahan rukti hai.**

```text
Input    Output
3        3 2
DFFDFD
```

Sample 1 me trolley kamra 1 me packet rakhti hai, kamra 3 tak jaati hai aur ek aur rakhti hai. Agla F aage nahi ja sakta, to wo palat kar kamra 2 pahunchti hai, jahan aakhri D ek aur packet rakhta hai. Trolley kamra 2 me rukti hai.

## Samasya samjho

- `n` kamron ki ginti hai aur string me commands kram se hain.
- `D` switch jaisa hai: packet rakhta hai ya wapas uthata hai.
- Ek hi kamra ho to `F` trolley ko kabhi nahi hilata.

> **Note:** Deewar par palatna aur chalna ek hi command me hota hai.

## Hal tak pahuncho

### Example 1: chhota corridor jisme aakhir par palatna padta hai

2 kamre lo aur commands FFD. Pehla F kamra 2 pahunchta hai. Doosre F ko aage koi kamra nahi milta, to wo palat kar kamra 1 aata hai. D wahan packet rakhta hai. Jawab 1 packet aur kamra 1 hai.

**Kyun ye example?** Isme deewar ek baar aati hai. Jo program sirf palatta hai, ya sirf khada rehta hai, wo doosra kamra print karta hai.

### Brute force

Packet wale kamron ki list rakho aur har D par usme dhoondho. 100000 commands par list lambi ho sakti hai, to jawab sahi hone par bhi time barbaad hota hai.

### Optimal

State chhoti hai: kamra, disha aur har kamre ka ek mark. Disha ko +1 ya -1 rakho. F par pehle room plus disha dekho; agar wo corridor ke bahar hai to disha palto, phir chalo. D par kamre ka mark palto aur ginti me 1 jodo ya ghatao. Commands par ek pass kaafi hai.

## Code likho

Input padho, `trolleyRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ward-trolley-packets-in-rooms-run]]

Time complexity O(n + m), m is the number of commands hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki D packet wapas bhi utha sakta hai, aur ginti sirf badhate rehna.

**Pehle poori state likho, phir ek baar me ek command sambhalo, aur sabse chhote size ko alag test karo.**
