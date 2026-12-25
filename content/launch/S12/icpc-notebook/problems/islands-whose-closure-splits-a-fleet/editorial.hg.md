## Samasya

**Har fleet ke liye gino ki kitne islands band hone par baaki do ships alag ho jaate hain.**

```text
Input     Output
5 5 4     2
1 2       1
2 3       0
3 1       1
3 4
4 5
2 1 5
3 3 4 5
2 1 2
2 3 5
```

Pehle map me island 5 tak island 3 aur 4 se hi ja sakte hain. 1 aur 5 wale ships ko dono todte hain. 3, 4 aur 5 wale ships me 3 band karne par 4 aur 5 jude rehte hain, to sirf 4 ginta hai.

## Samasya samjho

- Band island ka apna ship ginti me nahi aata.
- Ring apne islands ko bachati hai: ghoom kar doosra raasta hota hai.
- Ek ship wali fleet ko hamesha 0 milta hai.

> **Note:** Sirf cut islands hi kabhi kuch tod sakte hain.

## Hal tak pahuncho

### Example 1: line par fleet, ek side island ke saath

Channels 1-2, 2-3, 3-4 aur 2-5 lo, ships 1, 3 aur 5 par. Jodne wala subtree 2 se guzarta hai aur 1, 3, 5 par khatam hota hai. Island 2 ki teen branches hain, to wo todta hai. Island 3 cut island hai par sira hai, to nahi todta. Jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki cut island hona kaafi nahi, ships dono taraf hone chahiye.

### Brute force

Har fleet ke liye har island band karke map me search karo. Ye 30000 fleets me se har ek ke liye n searches hain.

### Optimal

Biconnected blocks nikaalo aur block-cut tree banao. Island x band karne se do ships tabhi alag hote hain jab x cut island ho aur jodne wale subtree ki kam se kam do branches usse niklein. Tree root karo, cut islands ko weight 1 do, aur ships ko DFS time se sort karo. Is cycle me padosiyon ke path weights ka sum subtree ke har node ko do baar ginta hai, top ko chhodkar, jise ek baar jodte hain. Phir har wo ship island ghatao jo subtree ka leaf hai: top ke neeche jiske andar koi aur ship nahi, aur top par jab baaki sab ek hi child me hon.

## Code likho

Input padho, `splitters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:islands-whose-closure-splits-a-run]]

Time complexity O((n + m + sum of k) · log n) hai aur extra space O(n + m) hai.

Aam galti: subtree ke sire wale ship island ko ginna, ya saare ship islands hata dena.

**Blocks ko tree nodes banao, to graph ka sawal subtree ka sawal ban jaata hai.**
