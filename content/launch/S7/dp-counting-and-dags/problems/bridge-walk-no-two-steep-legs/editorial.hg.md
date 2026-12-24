## Samasya

**Jab do steep legs lagaataar nahi ho sakti, to sabse chhoti lambai aur sabse chhote routes ki ginti batao.**

```text
Input     Output
4 5       8 2
1 2 3 1
2 4 3 1
1 3 4 0
3 4 4 0
2 3 1 0
```

Lambai 6 wala route 1-2-4 allowed nahi. Lambai 8 wale do allowed routes 1-3-4 aur 1-2-3-4 hain.

## Samasya samjho

- Legs one-way hain aur circle nahi.
- `steep` sirf ye rokta hai ki agli leg kaunsi ho sakti hai.
- Parallel legs se alag routes bante hain.

> **Note:** Platform tak ka sabse chhota raasta hamesha rakhne layak nahi hota: wo steep leg par khatam hokar agli ko rok sakta hai.

## Hal tak pahuncho

### Example 1: do tareekon se pahuncha gaya platform

Platform 2 par lambai 1 ki steep leg aur lambai 4 ki flat leg, dono aati hain. 2 se 3 wali leg steep hai, lambai 1. Sirf flat wala aage jaa sakta hai, to jawab 5 hai, 1 route ke saath, 2 nahi.

**Kyun ye example?** Isse dikhta hai ki lamba arrival jeet-ta hai, to dono rakhne padte hain.

### Brute force

Har allowed route chalo aur sabse chhoti lambai uski ginti ke saath yaad rakho. Line me har do platforms ke beech do legs hon to routes har kadam par double hote hain.

### Optimal

State platform aur aakhri leg ka type, dono ko banao. Har state ke liye sabse chhoti lambai aur us lambai wale routes ki ginti rakho. Platforms ko topological order me lo. State `(u, last)` se `u` ki har leg lo, sirf tab nahi jab `last` aur leg dono steep hon, aur lambai plus leg ko state `(v, steep)` ko offer karo: chhota offer badal deta hai, barabar wala ginti jodta hai. Platform `n` par dono lambaiyon me chhoti lo aur us lambai wali states ki ginti jodo.

## Code likho

Input padho, `shortestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-walk-no-two-steep-legs-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har platform par ek hi best value rakhna, ya dono end states barabar hon to dono ginti jodna bhool jaana.

**Agla kadam pichhle par tika ho, to pichhle ko state me daal do.**
