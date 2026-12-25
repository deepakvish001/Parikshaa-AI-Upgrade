## Samasya

**Kaunse routes ulte karein taaki ulta karne ka kharcha aur islands ke squared imbalance sabse kam hon.**

```text
Input      Output
3 3        7
10 10 10
1 2 5
2 3 5
1 3 7
```

Pehle map me islands 1 aur 3 ka lean 2 hai, to har ek 40 bharta hai, kul 80. 1 se 3 wale route ko 7 me ulta karne se har island balanced ho jaata hai.

## Samasya samjho

- Ek turn ek sire se doosre tak 2 units ka difference le jaata hai.
- Payment square se badhta hai, to bade lean chhote se kahin bure hain.
- Odd routes wala island kabhi 0 tak nahi pahunch sakta.

> **Note:** Har island par `out − in` ki parity uske routes ki ginti jaisi hoti hai.

## Hal tak pahuncho

### Example 1: shortcut wala path

Routes 1 se 2 aur 2 se 3 lo, har ek ka turning cost 2, aur weights 5, 5, 5. Waise hi rakho to islands 1 aur 3 ka lean 1 aur -1, island 2 ka 0, to bill 10. Dono ulte karne par 4 lagta hai aur lean wahi rehte hain, to rakhna best hai.

**Kyun ye example?** Isse dikhta hai ki poora path ulta karne se sirf uske dono sire badalte hain.

### Brute force

Ulte routes ka har set try karo. 250 routes par sets bahut zyada hain.

### Optimal

Ulte route ko us par ek unit flow samjho, daam c. Agar island f units zyada bhejta hai jitne leta hai, to difference `out − in − 2f` ho jaata hai. Payment f ka convex function hai. Source har island ko uske routes jitne unit arcs deta hai, daam payment ke badhne jitna, aur island `in` units sink ko lautata hai, to uska net bhejna f, `-in` se `out` tak kuch bhi ho sakta hai. Saare `m` units pahunchne chahiye. Har agla arc mehenga hai, to saste pehle liye jaate hain. Saare source daamon me ek fixed number jodo taaki koi negative na ho, aur aakhir me ghata do.

## Code likho

Input padho, `leastBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-ferry-routes-to-calm-h-run]]

Time complexity O(m · V · E) with shortest paths found by a queue hai aur extra space O(n + m) hai.

Aam galti: greedy se best single route ulta karna, ya island ke saare units ko ek hi daam dena.

**Node ka convex daam bas badhte cost wale bahut se parallel arcs hain.**
