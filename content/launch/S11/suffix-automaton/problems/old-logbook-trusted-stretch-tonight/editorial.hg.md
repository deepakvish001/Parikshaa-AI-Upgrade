## Samasya

**Aaj ke message ke har hisse me sabse lambi lagataar letters wali string batao jo logbook me kam se kam k baar aati ho.**

```text
Input   Output
abcab   2
cabca   1
2 3     0
1 5
4 5
1 1
```

"abcab" me sirf "a", "b" aur "ab" do baar aate hain. Message "cabca" me "ab" hai. Hisse "ca" me sirf "a" hai, aur "c" ek hi baar aata hai.

## Samasya samjho

- `s` logbook hai aur `t` aaj ka message.
- Sawaal phrase ko `t` ki positions `l..r` me baandhta hai, `s` me nahi.
- `s` me appearances overlap kar sakti hain.

> **Note:** Count poori logbook me hota hai. Sawaal sirf `t` me phrase ki jagah ko rokta hai.

## Hal tak pahuncho

### Example 1: ek rare match jiska tail common hai

s = "xyzyz" aur k = 2 lo. t = "xyz" padhte hue teesre letter par sabse lamba match "xyz" hai, jo ek baar aata hai. Uska suffix "yz" do baar aata hai, to wahan bharosemand length 2 hai. Hisse 3..3 me sirf "z" aata hai, to jawab 1.

**Kyun ye example?** Isme dono cut dikhte hain: count match ko kaatta hai, aur sawaal ka left kinara use phir kaatta hai.

### Brute force

Hisse ki har length aur har start try karo, aur har phrase logbook me gino. 100000 letters ke hisson par ye namumkin hai.

### Optimal

Logbook ka suffix automaton banao aur suffix links par counts jodo. Ek state ke saare phrases barabar baar aate hain, aur link par count sirf badhta hai. Isliye har state ke liye count kam se kam k wala sabse paas ka ancestor rakho, khud state samet. t padhte waqt position i par bharosemand length matched length hai agar state achhi hai, warna us ancestor ki length. Start i - length + 1 kabhi left nahi jaata, kyunki aakhri letter hatane par bharosemand phrase bharosemand hi rehta hai. Sawaal me binary search se pehla end dhundo jiska start kam se kam l ho. Usse pehle ke ends bas l se doori dete hain. Baad walon ke liye sparse table se range maximum.

## Code likho

Input padho, `longestTrusted` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:old-logbook-trusted-stretch-to-run]]

Time complexity O((|s| + |t|) · 26 + |t| log |t| + q log |t|) hai aur extra space O(|s| · 26 + |t| log |t|) hai.

Aam galti: poore hisse par range maximum lena aur bhoolna ki phrase l se pehle shuru ho sakta hai.

**Match ek baar saare sawaalon ke liye karo, phir sirf left kinara theek karo.**
