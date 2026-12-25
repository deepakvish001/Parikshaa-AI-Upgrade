## Samasya

**Sabse zyada crates aise rakho ki koi touching group teen ka na ho, aur ways gino.**

```text
Input   Output
1 4     3 2
....
```

Chaar khali cells ki row me chaaron se ek bada group banta hai. Doosra ya teesra cell chhodne par 1 aur 2 size ke groups bante hain, to 3 crates 2 tareekon se.

## Samasya samjho

- Touch ka matlab side share karna; corners nahi gine jaate.
- Group seedha pair ho sakta hai, par teen ki line ya L shape kabhi nahi.
- Do sets alag hain jab koi cell alag ho.

> **Note:** Har jagah pillar ho to khali placement hi ek tareeka hai.

## Hal tak pahuncho

### Example 1: do by do ka block

`2 × 2` floor me teen crates hamesha L banate hain, to best 2 hai. 4 me se koi bhi 2 cells theek hain: saath-saath wale pair hain, diagonal wale do singles. Isse 6 ways milte hain.

**Kyun ye example?** Ye dikhata hai ki L shape mana hai, chahe teen ki seedhi line na ho.

### Brute force

Cells ke saare sets try karo. 480 cells ke saath ye namumkin hai.

### Optimal

Teen ya zyada ke group me kisi crate ke do neighbours hote hain, aur do neighbours wala crate khud aisa group hai. Par sirf naya cell check karna kaafi nahi: uske neighbour ko doosra saathi mil sakta hai. Isliye profile har column ke aakhri decided cell ko khali, akela ya paired rakhta hai. Naya crate tab allowed hai jab upar aur left wale cells me se zyada se zyada ek bhara ho, aur wo akela ho. Phir dono paired ho jaate hain. Har profile best ginti aur use paane ke ways rakhta hai; badi ginti ways badal deti hai, barabar ginti jod deti hai. Profiles zyada se zyada `3^8` hain, 480 cells ke liye.

## Code likho

Input padho, `placeCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crates-never-three-joined-run]]

Time complexity O(h · w · 3^w) hai aur extra space O(3^w) hai.

Aam galti: Har column me sirf ek bit rakhna, ya naya crate left wale se jude to left ko paired mark karna bhool jaana.

**Profile me wahi rakho jo aage ke neighbour ko purane cell ke baare me jaanna zaroori hai.**
