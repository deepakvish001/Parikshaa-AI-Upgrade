## Samasya

**`s` se `t` tak roz ek station kholo taaki har shaam khula hissa aur band hissa dono connected hon.**

```text
Input     Output
6 7 1 6   1 2 3 4 5 6
1 6
1 2
2 3
3 4
4 5
5 6
2 4
```

Order 1 se 6 me station 2 se 5 tak har ek ka ek neighbour pehle khulta hai aur ek baad me. Isliye koi taraf kabhi nahi tootti.

## Samasya samjho

- Order me har station hona chahiye, shuru `s` se aur khatam `t` par.
- Dono hisse routes ke liye sirf apne stations use kar sakte hain.
- Koi bhi sahi order chalega, aur `-1` tabhi jab koi order na ho.

> **Note:** Ek station ka niyam kaafi hai: agar har station ka ek pehle wala neighbour hai, to khula hissa ek tukde ki tarah badhta hai. Ulta padho to baad wale neighbours band hisse ke liye yahi karte hain.

## Hal tak pahuncho

### Example 1: do rings jo ek station share karti hain

Rings 1, 2, 3 aur 3, 4, 5 lo, `s = 1`, `t = 5`. Order 1, 2, 3, 4, 5 chalta hai, jabki akele 3 ko band karne par metro kat jaati. `t = 2` ho to kuch nahi chalta: station 3 khulne ke baad 2 aur jodi 4, 5 alag ho jaate hain.

**Kyun ye example?** Isse dikhta hai ki choke station se dikkat nahi jab wo `s` aur `t` ke beech khada ho.

### Brute force

Khule stations ke saare sets par search karo. 30 stations me hi karib ek billion sets hain.

### Optimal

`s` se `t` tak ek extra track socho. Sahi order tabhi hai jab ab koi station metro ko na kaate. `s` se depth-first chalo, pehle `t` par, aur ek list rakho jo `s, t` se shuru hoti hai. Naye station `v` ke neeche ka walk ka hissa uske parent `p` ke upar ke ek sabse pehle station `x` ko chhoota hai. Agar list me `x`, `p` se pehle hai to `v` ko `p` ke theek pehle rakho; agar baad me hai to `p` ke theek baad. Har station par ek mark batata hai ki kaun sa case hai. Aakhir me har station ka niyam check karo; fail ho to `-1` print karo.

## Code likho

Input padho, `openingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:opening-order-of-metro-station-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: breadth-first order me kholna. Khuli taraf theek rehti hai, par band taraf ka koi kona apna aakhri contact kho sakta hai.

**Beech ke har station ko ek pehle wala aur ek baad wala neighbour chahiye, aur depth-first walk aisa order linear time me dhoondh leta hai.**
