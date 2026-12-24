## Samasya

**Wo chambers batao jahan cheenti chamber s se nahi pahunch sakti.**

```text
Input   Output
7 5 2   3
1 2     5 6 7
2 3
3 4
5 6
6 7
```

Cheenti chamber 2 me shuru hoti hai. Wo 1 aur 3 tak jaati hai, aur 3 se 4 tak. Chambers 5, 6, 7 sirf aapas me jude hain.

## Samasya samjho

- Tunnel dono taraf kaam karta hai.
- Cheenti kitne bhi tunnels chal sakti hai, sirf ek nahi.
- Jawab me pehle ginti, phir badhte kram me list.

> **Note:** Bina tunnel wala chamber pahunch se bahar hai, jab tak cheenti pehle se usme na ho.

## Hal tak pahuncho

### Example 1: ek chain aur ek alag jodi

5 chambers lo, tunnels 1-2, 2-3 aur 4-5, aur s = 4. Search 4 aur phir 5 mark karti hai. Koi naya neighbour nahi. 1, 2, 3 unmarked hain, to 3 aur phir 1 2 3 print karo.

**Kyun ye example?** Yahan cheenti chhote hisse me hai, to zyadatar chambers jawab me hain.

### Brute force

Saare tunnels baar baar padho. Ek sira mark ho to doosra mark karo. Jab poori reading me kuch na badle to ruko. Lambi chain ulte kram me ho to 60000 tunnels ko 60000 baar padhna padta hai.

### Optimal

s ko mark karke stack par rakho. Ek chamber nikalo, aur har unmarked neighbour ko mark karke push karo. Stack khaali hone tak har reachable chamber mark ho chuka hota hai. Phir 1 se n tak check karo.

## Code likho

Input padho, `unreachedChambers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-chambers-never-reached-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: tunnel ko sirf ek direction me store karna. Tab cheenti wapas nahi chal sakti.

**Jahan nahi pahunch sakte, wo ek search ke baad unmarked bacha hota hai.**
