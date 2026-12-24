## Samasya

**Camp 1 se camp n tak ke routes gino, modulo 1000000007.**

```text
Input   Output
4 5     3
1 2
2 3
1 3
3 4
2 4
```

Camp 2 tak 1 tareeka hai. Camp 3 par 1 aur 2 dono se aate hain, to 2 tareeke. Camp 4 par 3 se (2 tareeke) aur 2 se (ek tareeka) aate hain, to 3 tareeke.

## Samasya samjho

- `a[i]` se `b[i]` ek trail hai, aur us par sirf upar ki taraf chal sakte ho.
- Parallel trails alag hain, to har ek apne routes jodti hai.
- Jis camp tak koi pahunch hi nahi sakta, uske 0 tareeke hain.

> **Note:** Har trail me `a < b` hai, isliye camp ke number khud aisa order dete hain jisme har ginti use hone se pehle taiyaar hoti hai.

## Hal tak pahuncho

### Example 1: ek diamond aur ek shortcut

Camps 1 se 4 lo, trails 1-2, 1-3, 2-4, 3-4 aur 1-4 hain. Camp 2 aur 3 ko 1-1 tareeka milta hai. Camp 4 me camp 2 se 1, camp 3 se 1 aur seedhi trail se 1 aata hai, to 3 tareeke.

**Kyun ye example?** Teen trails ek hi camp par khatam hoti hain, to dikhta hai ki alag aakhri trails ki ginti judti hai, badalti nahi.

### Brute force

Camp 1 se har route par chalo aur jo camp n par pahunche unhe gino. Lambi line me parallel trails hon to routes har camp par double hote hain, to 50 camps bhi bahut zyada hain.

### Optimal

Routes ko unki aakhri trail se baanto. Jin routes ki aakhri trail `u` se `v` hai, wo utne hi hain jitne `u` tak ke routes. To `ways[v]` aane wali trails ke `ways[u]` ka jod hai. `ways[1] = 1` se shuru karo, `u` ko 1 se n tak dekho, aur `ways[u]` ko har `v` me jodo jahan wo jaata hai. Har jod ke baad remainder lo taaki numbers chhote rahen.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-one-way-trail-route-count-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: counts ko trails ki list wale order me update karna. Tab koi camp adhoori ginti aage bhej deta hai.

**Paths ginne ho to aakhri kadam par jodo, aur aisa order lo jisme pehle wale nodes poore ho chuke hon.**
