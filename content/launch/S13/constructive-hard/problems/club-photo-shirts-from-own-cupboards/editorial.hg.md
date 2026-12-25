## Samasya

**Har member ko uska apna ek colour do taaki rivals alag hon, ya -1 print karo.**

```text
Input     Output
5 6       4 9 7 8 7
1 2
2 3
3 4
4 5
5 1
2 4
2 4 7
3 7 8 9
2 7 8
3 7 8 9
2 7 9
```

Member 1 ke paas colour 4 hai aur rival 2 ke paas nahi. Member 1 ke 4 pehenne ke baad member 2 ke paas sirf do khule rivals ke liye teen colours hain. Isliye member 2 aakhri ja sakta hai.

## Samasya samjho

- Jo member kam se kam ek rival se pehle chunta hai use hamesha colour milta hai: shirt pehne rivals uske colours se kam hain.
- Isliye sirf aakhri member khatre me hai, aur use extra colour chahiye.

> **Note:** Kisi ek member ke bina bhi club juda rehta hai, isliye hum ek member ko pehle shirt de sakte hain.

## Hal tak pahuncho

### Example 1: ek jaise sets

Ring 1-2-3-4 lo, sabke paas colours 5 aur 6. Member 1 leta hai 5, members 2 aur 4 lete hain 6, member 3 leta hai 5. Paanch ki ring me aakhri member ko dono colours dikhte hain.

**Kyun ye example?** Isse dikhta hai ki ek jaise sets ko alag se dekhna padta hai.

### Brute force

Member by member saare colours try karo. 10000 members ke liye ye kabhi khatam nahi hota.

### Optimal

Aakhri member root hai, aur baaki door se paas chunte hain, har koi root ke raaste ke agle member se pehle. Agar kisi ke paas extra colour hai, to wahi root hai. Nahi to rivals `u`, `v` dhoondho jahan `u` ke paas aisa colour ho jo `v` ke paas nahi: `u` use pehnta hai aur `v` root hai. Nahi to saare sets ek jaise hain. Poora club aur odd ring namumkin hain. Warna aise do members ko ek colour do jo rivals nahi hain par jinka ek common rival hai, yaani root. Baaki log jude rehne chahiye. Member 1 ko do kadam door wale member ke saath try karo. Agar isse club kat jaata hai, to member 1 ke koi do rivals kaam karte hain.

## Code likho

Input padho, `pickShirts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:club-photo-shirts-from-own-cup-run]]

Time complexity O(28 · m) at most, 28 is the number of pairs among 8 rivals hai aur extra space O(n + m) hai.

Aam galti: ye check na karna ki baaki log jude rehte hain. Tab kuch members ki baari kabhi nahi aati.

**Greedy ko sirf ek extra choice chahiye, bilkul ant me: use dhoondho ya banao.**
