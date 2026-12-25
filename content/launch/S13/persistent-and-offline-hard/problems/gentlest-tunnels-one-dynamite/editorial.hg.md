## Samasya

**Har poochhe gaye cave ke liye us sabse behtar sorted list ka `k`-th number batao jo zyada se zyada ek udaayi tunnel wale route se ban sakti hai.**

```text
Input   Output
6 6 5   4
1 2 4   4
1 3 7   3
2 4 6   0
3 4 5   -1
4 5 3
3 5 8
4 1
5 1
5 2
5 3
6 1
```

Cave 2 se tunnels 4 aur 6 cave 4 tak jaati hain. 6 udaane par list 4 hai. Tunnel 3 aage cave 5 tak jaati hai, to uski list 4, 3 hai aur teesra number nahi hai.

## Samasya samjho

- List sabse hard number se compare hoti hai.
- Jo list pehle khatm ho wo behtar hai, jaise dictionary me chhota word pehle aata hai.
- Dynamite free hai, isliye robot koi tunnel leta hai to use hamesha use karta hai.

> **Note:** Dynamite ke saath sabse achha route wahi ho jo bina dynamite ke hai, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: dynamite raasta badal deta hai

Ek cave tak do routes hain: tunnels 5, 5 aur tunnels 9, 1. Bina dynamite 5, 5 behtar hai. Uske saath lists 5 aur 1 ban jaati hain, to doosra route jeetta hai.

**Kyun ye example?** Sabse achhe saade route ki sabse hard tunnel udaane se 5 milta hai, 1 nahi.

### Brute force

Saare routes try karo; wo exponential ho sakte hain. Har cave ki ek sorted list me bhi 30000 tak numbers hote hain, to lists copy karna karib 10^9 steps aur utni hi memory leta hai.

### Optimal

Do lists me wahi number daalo: behtar wali behtar hi rehti hai. Isliye sabse behtar list pichhle cave ki sabse behtar list se banti hai. Har cave par do rakho: abhi tak blast nahi, aur zyada se zyada ek blast. List sorted hardness values par counts ka tree hai, aur nayi list sirf ek path copy karti hai, karib 16 nodes. Har value ko ek random fingerprint milta hai, aur node apne neeche ka sum rakhta hai. Compare karne ke liye harder half me jao agar uske sums alag hain, warna softer half me. Aakhri value par chhota count behtar hai. `k`-th number hard side se counts ginkar milta hai.

## Code likho

Input padho, `kthHardest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gentlest-tunnels-one-dynamite-run]]

Time complexity O((m + q) log m) hai aur extra space O(m log m) hai.

Aam galti: sirf ek state rakhna aur end me udaana.

**Agar insertion order nahi badalta, to poori lists DP values ban sakti hain, aur versions unhe sasta banate hain.**
