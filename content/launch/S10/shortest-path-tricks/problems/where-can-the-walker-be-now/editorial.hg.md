## Samasya

**Har x ke liye gino ki 1 se n tak kisi shortest route wala walker x metre ke baad kitni jagahon par ho sakta hai.**

```text
Input         Output
4 5 6         1 2 2 2 1 0
1 2 2
2 4 4
1 3 3
3 4 3
2 3 5
0 1 2 3 6 7
```

Routes 1-2-4 aur 1-3-4 dono ki length 6 hai. x = 2 par jagah village 2 aur track 1-3 ke andar ka ek point hai.

## Samasya samjho

- Sandesh wala sirf unhi tracks aur villages par ho sakta hai jo kisi shortest route par hain.
- Village ek hi baar ginta hai, par do tracks do alag points dete hain.
- Agar village n tak pahunch nahi, ya x shortest route se lamba hai, to count 0 hai.

> **Note:** Track ki length kam se kam 1 hai, isliye track ke andar ka point kabhi village nahi hota.

## Hal tak pahuncho

### Example 1: ek dead end

Tracks 1-2 3 ka, 2-4 3 ka aur 2-3 1 ka lo. Shortest route 1-2-4, 6 metre. x = 4 par jo sirf village 1 se aage dekhe, wo village 3 ko bhi soch sakta hai, kyunki wo 4 metre door hai. Par village 3 se poora route 6 se lamba ho jayega. To ek hi jagah hai, track 2-4 ke andar.

**Kyun ye example?** Isse dikhta hai ki kisi point tak shortest hona kaafi nahi; n tak ka baaki raasta bhi shortest hona chahiye.

### Brute force

Har x ke liye har village aur har track check karo. 20000 values aur 20000 tracks par ye karib 800 million checks hain.

### Optimal

Village 1 se distances `d1` aur village n se `dn` nikalo. `a` se `b` chala gaya track shortest route par theek tab hai jab `d1[a] + w + dn[b]` total ke barabar ho. Tab wo distances `d1[a]` aur `d1[a] + w` ke beech chala jata hai, to andar ke har x ke liye ek point deta hai. Saare starts aur ends sort karo: x wale intervals ki ginti hai x se chhote starts minus x tak ke ends. Phir `d1` x ke barabar wale sahi villages jodo, teesre sorted array se.

## Code likho

Input padho, `placesAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:where-can-the-walker-be-now-run]]

Time complexity O((n + m + q) log(n + m)) hai aur extra space O(n + m + q) hai.

Aam galti: sirf `d1[a] + w == d1[b]` check karna. Isse dead end wale tracks bhi aa jaate hain.

**Shortest-route graph ke har edge ko distance line par interval banao, to position ke sawaal ginti ban jaate hain.**
