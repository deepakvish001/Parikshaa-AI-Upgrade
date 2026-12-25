## Samasya

**Wo sabse chhota D batao jisse har chahiye wali jagah ko apna officer zyada se zyada D kilometre door se mile.**

```text
Input             Output
8                 2
0 0 3 0 0 0 0 0
1 0 0 0 2 0 0 0
```

Post 3 se posts 1 aur 5 dono 2 kilometre door hain, aur koi chahiye wali jagah isse paas nahi, to jawab 2 hai.

## Samasya samjho

- `have[i]` aur `need[i]` counts hain, aur billion tak ho sakte hain.
- Ek post ke officers alag-alag posts par ja sakte hain, dono taraf bhi.
- Sirf sabse lambi walk matter karti hai, total nahi.

> **Note:** Itne bade counts me officers ko ek-ek karke nahi sambhal sakte.

## Hal tak pahuncho

### Example 1: chhe posts par do groups

Chaar officers post 1 par hain, aur posts 2 aur 6 ko do-do chahiye. D = 1 par do aage jaate hain aur do 1 se 6 wali road se peechhe, to jawab 1 hai.

**Kyun ye example?** Jo tareeka sirf post 1 se upar ki taraf chalta hai wo 5 batayega.

### Brute force

Single officers ko single jagahon se match karo. Ye 10^14 tak ho sakte hain.

### Optimal

Ring ko kholo aur officers aur jagahon ko kram se number do. Best plan me koi overtake nahi karta, to officer k jagah k + s leta hai. Ek fixed D check karo. Post i ke officers A+1 se A+h ke liye pahunch wali jagahein P(i-D-1) se upar aur P(i+D) tak hain, jahan P kisi position tak ki jagahein ginta hai. Isliye s kam se kam P(i-D-1) - A aur zyada se zyada P(i+D) - A - h hai. D tab chalta hai jab ye saare intervals milte hain. D par 0 se n/2 tak binary search karo.

## Code likho

Input padho, `lastArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:officers-walk-the-ring-road-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: wo shift lena jisse total walking sabse kam ho. Usme kisi ek officer ko zaroorat se lambi walk mil sakti hai.

**Ring par kram banaye rakho aur ek anjaan shift dhoondho.**
