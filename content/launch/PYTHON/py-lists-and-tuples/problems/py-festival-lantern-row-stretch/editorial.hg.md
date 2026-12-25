## Samasya

**Usi list ke andar ek hisse ko kisi bhi size ke doosre set se kaise badlein?**

```text
Input       Output
4 2         4 15
5 6 7 8     4 16
2 3 2 1 1   5 1 1 9
4 4 1 9
```

Sample 1 mein positions 2 aur 3 ke codes `6 7` ban jaate hain `1 1`, to row `5 1 1 8` hoti hai, aur phir `8` badal kar `9` hota hai.

## Samasya samjho

- Positions `1` se shuru hoti hain, list index `0` se.
- Row badi, choti ya utni hi lambi reh sakti hai.

> **Note:** `end = start - 1` se khaali slice banta hai, to kuch nahi hatta.

## Hal tak pahuncho

### Example 1: bina hataye jodna

Row `3 3 3` lo. `start = 3`, `end = 2` aur naya set `8` ho to slice `row[2:2]` khaali hai. Usme `[8]` assign karne par `3 3 8 3` banta hai. Ab `start = 1`, `end = 2` aur khaali naya set matlab `row[0:2] = []`, aur `8 3` bachta hai.

**Kyun ye example?** ek hi line insert aur delete dono sambhal leti hai.

### Brute force

Purane lanterns ek ek karke pop karo aur naye ek ek karke insert karo. Ye sahi hai, par har step baaki list ko khiskata hai, aur positions mein galti aasani se hoti hai.

### Optimal

`=` ke left side ka slice usi list ke ek hisse ka naam hai. Position `start` ka index `start - 1` hai. Slice apne doosre index se pehle rukta hai, aur position `end` ka index `end - 1` hai, isliye doosra index theek `end` hai. To `row[start - 1:end] = new` hissa hata kar wahan `new` rakh deta hai, dono ki lambai kuch bhi ho.

## Code likho

Input padho, `replace_part` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `row = row[:start - 1] + new + row[end:]` likhna. Isse local naam ke neeche nayi list banti hai, aur caller ke paas purani row rehti hai.

**Slice mein assign karne se list badalti hai; naam mein assign karne se nahi.**
