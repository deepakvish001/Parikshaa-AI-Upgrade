## Samasya

**k lever pulls ki wo sequences gino, jisme ek lever lagataar do baar na ho, jinke baad theek t wale gates khule hon.**

```text
Input     Output
3 4 2 2   0 2 2 2
1 2 3
0 1 2 3
```

Teen levers 1, 2 aur 3 palatte hain. Do alag levers kabhi cancel nahi hote, to target 0 ko kuch nahi milta. Baaki har target baaki do levers se dono kram me banta hai.

## Samasya samjho

- Khule gates saare kheenche gaye numbers ka XOR hain.
- Levers apni jagah se alag maane jaate hain, number se nahi.
- Har ginti modulo 998244353 me li jaati hai.

> **Note:** Ek hi lever ho aur k 2 ya zyada ho to koi allowed sequence nahi hai.

## Hal tak pahuncho

### Example 1: ek gate aur teen levers

Levers 1, 1 aur 0 aur do pulls. Transform index 1 par value c = -1 - 1 + 1 = -1 hai, aur index 0 par 3. Phir W2 = c·c - 3, yaani 6 aur -2. Ulta transform: target 0 ko (6 - 2) / 2 = 2 aur target 1 ko (6 + 2) / 2 = 4.

**Kyun ye example?** Do levers ka number same hai, phir bhi wo ek ke baad ek aa sakte hain.

### Brute force

Gates ki state aur aakhri lever rakho, aur pull dar pull chalo. k ek billion tak ho to ye kabhi khatam nahi hoga.

### Optimal

XOR transform XOR ko multiplication bana deta hai, to har transform index alag solve hota hai, jahan c levers par +1 ya -1 ka sum hai. Ek pull se c milta hai. Do pulls ke liye c·c lo aur n repeat pairs hatao. Lambi sequences me aage ek lever jodo: c·W(t-1), aur jo pehla lever dohrate hain unhe hatao, wo (n-1)·W(t-2) hain. Doubling se k tak pahuncho, barabar c dobara use karo, ulta transform karke 2^m se bhaag do.

## Code likho

Input padho, `leverWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-levers-never-same-twice-run]]

Time complexity O(n + 2^m · (m + log k) + q) hai aur extra space O(2^m) hai.

Aam galti: har step me n - 1 ki jagah n lagana, ya c ki power k lena jaise repeat allowed ho.

**Pichhli chaal ulatne par rok lagao to power ki jagah do-term recurrence aati hai.**
