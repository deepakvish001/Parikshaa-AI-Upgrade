## Samasya

**Batao ki badhte border par kaun sa weaver jeet pakki kar sakta hai, aur khel kitne knots baad khatam hota hai.**

```text
Input   Output
2 3     FIRST 3
U aa
U bb
L aba
```

Pehle `a` likhne se saamne wale ke paas sirf `b` bachta hai, aur phir `aba` ek knot door hai. Kul 3 knots.

## Samasya samjho

- `k` batata hai ki kaun se colours ke knot lag sakte hain.
- Har motif ka ek kind hai: `L` poora karne wale ko jitata hai, `U` harata hai.
- `DRAW` ka matlab khel hamesha chal sakta hai.

> **Note:** Border bina rukawat badh sakta hai, to poora border state nahi ho sakta. Sirf uska wo sabse lamba ending matter karta hai jo kisi motif ki shuruaat hai.

## Hal tak pahuncho

### Example 1: ek colour wala jaal

Ek colour aur unlucky motif `aaa` ho to knots majboori ke hain. Pehla `a` lagata hai, doosra `a` lagata hai, aur pehle ko teesra `a` lagana padta hai aur wo haarta hai. Yani doosra 3 knots baad jeetta hai.

**Kyun ye example?** Isse dikhta hai ki haarne wale ke paas bachne ka raasta nahi, aur lambai bhi jawab ka hissa hai.

### Brute force

Motif ki har shuruaat ko position maano aur 1 knot, 2 knots aur aage ke liye dhoondo ki kaun jeet pakki kar sakta hai. Har round saari positions dekhta hai, aur khel lagbhag 100000 knots chal sakta hai, to ye bahut slow hai.

### Optimal

Aho-Corasick automaton banao aur dono marks suffix links ke saath aage bhejo. Unlucky state me jaane wali move haarti hai, lucky state me jaane wali jeetti hai. Phir queue se ulta chalo. Jis state ke paas lucky move hai wo 1 me jeeti. Jiski saari moves unlucky hain wo 1 me haari. Haari state pop ho to usme le jaane wali har state jeeti hai. Jeeti state pop ho to parents ki khuli moves ka count ghatao, zero par wo haare. Queue lambai ke kram me pop karti hai, to winner ko sabse chhota aur loser ko sabse lamba khel milta hai.

## Code likho

Input padho, `borderGame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-border-lucky-unlucky-moti-run]]

Time complexity O(total length · k) hai aur extra space O(total length · k) hai.

Aam galti: cycles wale graph par seedha memo search chalana, jo draw ko galat value deta hai.

**Cycles wale graph ke khel ko ant se ulta solve karte hain, aur jo khula reh jaaye wo draw hai.**
