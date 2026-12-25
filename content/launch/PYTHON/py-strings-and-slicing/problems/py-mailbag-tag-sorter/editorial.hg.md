## Samasya

**Har tag ko uski shuruaat aur ant se kaise label karein jab dono ke kai options hon?**

```text
Input       Output
4 2 1       BOTH
SP          URGENT
X-          FRAGILE
-G          PLAIN
SPdelhi-G
X-pune
kota-G
spagra
```

`SPdelhi-G` `SP` se shuru aur `-G` par khatam hota hai, isliye `BOTH`. `X-pune` sirf shuruaat mein match karta hai, `kota-G` sirf ant mein, aur `spagra` ka case alag hai.

## Samasya samjho

- Prefix sirf shuru mein gina jaata hai aur suffix sirf ant mein.
- Options ki khaali list kisi bhi tag se match nahi karti.

> **Note:** options ki length alag hoti hai, isliye ek tay slice sabko check nahi kar sakta.

## Hal tak pahuncho

### Example 1: raat ki train ke bags

Prefixes `R` aur `NT` lo aur suffix `9`. Tag `NT409` doosre option `NT` se shuru hota hai, to urgent hai, aur `9` par khatam hota hai, to jawab `BOTH`. Tag `aR90` ke andar `R` aur `9` hain par wo `a` se shuru aur `0` par khatam hota hai, isliye `PLAIN`.

**Kyun ye example?** isse dikhta hai ki sirf tag ke dono sire matter karte hain.

### Brute force

Har tag ke liye saare prefixes par loop chalao aur usi length ka slice milao, phir suffixes ke liye bhi yahi karo. 2000 tags aur 40 options ke saath ye kaafi tez hai, par do andar wale loops aur do flags lagte hain.

### Optimal

`startswith` aur `endswith` tuple lete hain aur koi ek member fit ho to `True` dete hain. Dono tuples tags wale loop se pehle ek baar banao. Har tag ke liye dono jawab boolean mein lo aur word chuno, pehle dono wala case check karke. Khaali tuple apne aap `False` deta hai, isliye alag code nahi chahiye.

## Code likho

Input padho, `sort_tags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * (p + s) * L) hai aur extra space O(n) hai.

Aam galti: seedhi list de dena, jisse `TypeError` aata hai, ya `in` lagana, jo tag ke beech mein bhi text dhoondh leta hai.

**Kai shuruaat ya ant ek hi call mein jaate hain, tuple ban kar.**
