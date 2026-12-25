## Samasya

**Wo cable dhoondo jiske katne se sabse zyada ward-lab pairs alag hote hain.**

```text
Input   Output
5 5     4
WW.LL
1 2
2 3
3 1
3 4
4 5
```

Rooms 1, 2, 3 ka ring hai, to wo cables safe hain. Cable 3-4 do wards ko do labs se alag karti hai.

## Samasya samjho

- Pair me ek ward aur ek lab hai, kaun kis taraf ho farak nahi padta.
- Cut tabhi matter karta hai jab doosra raasta na ho.
- Parallel cables ek doosre ko bachati hain.

> **Note:** Aisi cable ko bridge kehte hain. Saare bridges ek hi search me mil jaate hain.

## Hal tak pahuncho

### Example 1: ek ring aur ek poonch

Rooms 1, 2, 3 ring me hain aur 3-4-5 poonch hai. Kinds L, ., W, W, L. Kul 2 wards aur 2 labs. Cable 4-5 ek lab kaatti hai: upar 2 wards gune 1 lab, 2. Cable 3-4 rooms 4 aur 5 kaatti hai jinme 1 ward aur 1 lab: 1·1 + 1·1 = 2. Jawab 2.

**Kyun ye example?** Doosre cut me pairs ki dono directions aati hain.

### Brute force

Har cable hatakar network dobara search karo. 50000 cables par ye billions of steps hai.

### Optimal

Room 1 se DFS chalao aur rooms ko pehli baar dikhne ke kram me number do. Har room ka low rakho: uske hisse se ek extra cable use karke pahunchne wala sabse chhota number. Jab p ka child x poora ho, to low[x] > p ka number ho to cable bridge hai. Uske hisse me w wards aur l labs hain, to w·(L-l) + (W-w)·l pairs alag hote hain. Phir counts p me jodo. Jis cable se aaye use uske apne id se skip karo.

## Code likho

Input padho, `worstCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-cable-cut-cut-off-pai-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: cable ki jagah parent room ko skip karna, jisse double cables galat ho jaati hain.

**low values wala ek DFS har single-cable sawaal ka jawab de deta hai.**
