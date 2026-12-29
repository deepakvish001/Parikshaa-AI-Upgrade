**`n` post offices ke ek tree me batao ki zyada se zyada kitne letters sort ho sakte hain.**

- Office `1` head office hai. Baaki har office `i` ek parent office ko report karta hai jiska number chhota hai.
- Office `i` ke paas apne `a_i` unsorted letters hain aur wo total zyada se zyada `c_i` letters sort kar sakta hai.
- Office `i` ka letter office `i` par sort ho sakta hai, ya head office ki taraf upar le jaakar wahan sort ho sakta hai. Wo **zyada se zyada `k_i` steps** chadh sakta hai.
- Ek office ke alag letters alag jagah sort ho sakte hain.
- Jo letter kahin sort nahi hota wo unsorted rehta hai.

Function `mostSorted(n, parent, a, c, k)` likho (Python aur C me: `most_sorted`) jo ye ginti lautaye.
