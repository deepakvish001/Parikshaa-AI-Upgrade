## Samasya

**`s` ki sabse lambi string dhoondho jo `t` me bhi khadi hai jab uske ek point par `g` atoms ka spacer daala ja sakta hai.**

```text
Input    Output
dbcad    4
bxxcad
2
```

String `bcad` `s` me aati hai. `t` me spacer `xx` `b` aur `cad` ke beech khada hai, to rod me 1 + 3 = 4 atoms hain.

## Samasya samjho

- `s` me `X` aur `Y` ek doosre ko chhoote hain, par `t` me unke beech theek `g` atoms hain.
- Khaali `X` ya `Y` ke saath rod ek common tukda hai, par spacer ko phir bhi uske paas `g` atoms chahiye.
- Spacer ke atoms se fark nahi padta.

> **Note:** Spacer poore `t` ko dhak sakta hai; tab jawab 0 hai.

## Hal tak pahuncho

### Example 1: chhota left part jo jeetta hai

`s = abxbcd`, `t = abzcd` aur `g = 1` lo. `z` se pehle ka left part `ab` `s` me `x` se pehle aata hai, to wo sirf 2 deta hai. Chhota left part `b` `s` me ek aur jagah hai, aur wahan `cd` uske baad aata hai. Isse `bcd` milta hai, 3 atoms.

**Kyun ye example?** Pehle sabse lamba `X` lena galat hai, to dono parts ko saath me dekhna padta hai.

### Brute force

`s` ke har point ko spacer ki har jagah se check karo. Ye 2.5 billion pairs hain, chahe har ek me ek hi step lage.

### Optimal

Points ka ek pair common suffix plus common prefix deta hai. Points ko dono se sort karo. Common suffixes ke tree me ek node ke neeche ke saare points kam se kam uski depth share karte hain. Unme best common prefix doosre order ke un do padosiyon ka hai jo alag strands se aate hain. To in points ko linked list me rakho. Heavy path par neeche jaate hue light side delete karo, aur har delete hone wale point ko current depth par uske padosiyon se check karo. Ek point `O(log N)` baar delete hota hai.

## Code likho

Input padho, `longestRod` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rod-split-by-a-spacer-run]]

Time complexity O(N log^2 N), N = |s| + |t| hai aur extra space O(N log N) hai.

Aam galti: padosiyon ko check karna bina ye pooche ki wo kis strand se aate hain.

**Do trees par sum ke liye ek tree par chalo aur doosre ko sorted list ki tarah rakho.**
