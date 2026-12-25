## Samasya

**Har actor ke liye saare valid schedules me pehle se aakhri scene tak ke din jodo.**

```text
Input   Output
3 1 2   7
1 3     3
2 1 3
1 2
```

Sirf ek rule, 1 pehle 3, ho to teen schedules hain. Scenes 1 aur 3 ka span 3, 2 aur 2 din hai, total 7. Akela scene hamesha 1 din leta hai, total 3.

## Samasya samjho

- Rules sirf order rokte hain; scene numbers se din pata nahi chalta.
- Beech ka din bhi gina jaata hai, chahe actor act na kare.
- Totals 32 bits se bade ho sakte hain, par 64 bits me aa jaate hain.

> **Note:** Schedules list karna bekaar hai: 17 free scenes ke 300 trillion se zyada orders hain.

## Hal tak pahuncho

### Example 1: teen scenes aur ek rule

Scenes 1, 2, 3 lo, rule 1 pehle 2, aur actor scenes 1 aur 2 me hai. Schedules 123, 132 aur 312 hain. Spans 2, 3 aur 2, total 7. Sets me, actor do dino ke beech payroll par tabhi hai jab shot set me scene 1 ho par scene 2 nahi: sets {1} aur {1,3}.

**Kyun ye example?** Set {1,3} aisa din dikhata hai jab actor ko bina acting ke paisa milta hai.

### Brute force

Har order try karo, valid wale rakho aur har actor naapo. Ye `n!` orders guna actors hai.

### Optimal

Span 1 plus uske andar ke day borders ki ginti hai. Day `t` ke baad wala border andar tab hai jab ab tak shot scenes ke set `m` me actor ke scenes `S` me se kuch hon par saare nahi. `m` se guzarne wale schedules `reach[m] · finish[m]` hain, dono simple subset DP se milte hain. Saare sets par inka jod `orders · (n+1)` hai. Jin sets me `S` ka koi nahi (complement ke saare subsets) aur jin me poora `S` hai (`S` ke saare supersets) unhe ghatao, phir shuru ke 1 ke liye `orders` jodo. Subsets aur supersets par sum ek baar `O(2^n · n)` me bana lo, to dono numbers lookup se milte hain.

## Code likho

Input padho, `actorDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:actor-days-over-all-schedules-run]]

Time complexity O(2^n · n + q · n) hai aur extra space O(2^n) hai.

Aam galti: Har actor ke liye saare sets par loop karna, ya random order ka average span lagana jabki rules use badalte hain.

**Length ko borders me badlo, phir gino ki har prefix set se kitne orders guzarte hain.**
