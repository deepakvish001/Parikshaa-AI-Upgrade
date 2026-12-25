## Samasya

**Alag junctions ke ordered pairs gino, aur jo pairs tree ki symmetry se ek doosre par jaate hain unhe ek maano.**

```text
Input   Output
5       10
1 2
1 3
2 4
3 5
```

Paanch ki line me depot ki 3 kism ki jagahein hain, aur wo pump ki 4, 4 aur 2 kism ki jagahein deti hain.

## Samasya samjho

- Pair ordered hai: pehle depot, phir pump.
- Rename ko har track bachana hai, yaani wo poore tree ki symmetry hai.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Do depots ek jaise theek tab hain jab ek par root kiya tree doosre par root kiye tree ki shape ka ho.

## Hal tak pahuncho

### Example 1: judwa shaakhayein

Junction 1 ki do barabar shaakhayein hain, har ek do leaves wala junction, aur kuch nahi. Depot 1 par ho to pump bachcha ya pota ho sakta hai: 2 jagahein, jabki baaki junctions 6 hain. Kisi aur kism ke junction par depot symmetry todta hai aur zyada jagahein chhodta hai.

**Kyun ye example?** Barabar shaakhon ko ek baar ginna hai, har gehrai par.

### Brute force

`n²` chunaavon me har ek ko canonical string likho aur alag strings gino. Chhote trees ke aage ye bahut slow hai.

### Optimal

Pehle depot ki jagahein gino, phir depot tay karke pump ki. Depot root ho to symmetry sirf barabar shape wali child shaakhon ko badal sakti hai, to `places(v) = 1 + sum of places(c)`, sirf alag child shapes par. Pump depot nahi ho sakta, to root ka 1 hatao. Do depots ek jaise hain jab poore tree ka hash dono se same ho. Shaakhon ko neeche se `1 + sum of mix(child hash)` se hash karo, phir reroot karo: child ke peeche ki shaakh poora hash minus us child ka mixed hash hai, aur uske places root ka sum hai, bina us child ke agar uski shape ek hi baar aati ho. Har alag poore hash ke liye sum ek baar jodo.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-and-pump-choices-that-di-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saare children ke places jodna, jisse judwa shaakhayein do baar ginti hain.

**Trees me symmetry ginna: har alag child shape ek baar gino, aur har root try karne ke liye reroot karo.**
