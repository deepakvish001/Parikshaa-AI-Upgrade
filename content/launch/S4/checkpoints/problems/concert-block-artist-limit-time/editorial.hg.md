## Samasya

**Sabse zyada lagataar gaane batao jinme koi artist c se zyada baar na ho aur total length limit tak ho.**

```text
Input           Output
7 2 20          6
7 3 7 7 3 5 5
4 3 5 2 6 1 2
```

Gaane 2 se 7 me teen artists ke do-do gaane hain aur wo 19 seconds ke hain, to saare 6 fit hote hain.

## Samasya samjho

- Block playlist ka lagataar hissa hota hai.
- Dono niyam ek saath sahi hone chahiye.
- Jawab gaanon ki ginti hai, seconds nahi.

> **Note:** Block me se gaane hatane se koi niyam kabhi nahi toot sakta, isliye window kaam karti hai.

## Hal tak pahuncho

### Example 1: ek chhoti playlist

Artists 1, 2, 1, 1, lengths 3, 3, 3, 3, c = 2 aur limit 10 lo. Pehle teen gaane 9 seconds ke hain aur theek hain. Chautha gaana artist 1 ke teen gaane kar deta hai, to gaana 1 hatao. Block gaane 2 se 4 hai, 9 seconds, size 3.

**Kyun ye example?** Isse dikhta hai ki naya gaana niyam tode to sirf left end ko hilana hota hai.

### Brute force

Har gaane se shuru karke niyam tootne tak badhao. Badi limit par ye karib n²/2 hai, ek billion se zyada steps.

### Optimal

Window me har artist ke gaanon ki ginti map me aur total length rakho. Naya gaana jodo. Jab tak uske artist ke `c` se zyada gaane hon ya total `limit` se upar ho, sabse left wala gaana dono se hatao. Tab window is gaane par khatam hone wala sabse lamba allowed block hai. Dono ends sirf aage jaate hain.

## Code likho

Input padho, `longestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:concert-block-artist-limit-tim-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: niyam tootne par poori window khaali kar dena. Uske aakhir ke kai gaane abhi bhi theek the.

**Jab chhoti window hamesha theek ho, to right badhao aur left ghatao.**
