## Samasya

**Batao ki do likhe hue naam ek hi naam ho sakte hain ya nahi, jo do baar suna gaya.**

```text
Input
2
{"name": "Laxmi Chowdhari", "shop": ["Lakshmi Chaudhary", "Lakshmi Patil", "Smt. LAXMI CHOUDHRY"]}
{"name": "Venktesh", "shop": ["Venkatesh", "Dr. Venkatseh", "Pooja"]}

Output
{"alike": [1, 3]}
{"alike": [1]}
```

`Laxmi Chowdhari` aur `Lakshmi Chaudhary` ki keys same hain. `Choudhry` ki key mein ek letter kam hai, aur paanch letter ki key mein ye chalta hai.

## Samasya samjho

- Key ek awaaz ki spellings ko jodti hai: `ksh` aur `x`, `au` aur `ow`, `ee` aur `i`.
- Chook wala rule typing ki galtiyon ko jodta hai, aur sirf lambi keys mein.
- Badla hua letter nahi maante, kyunki wo aksar doosra naam hota hai.

> **Note:** "Alike" ek sujhaav hai. Score mein use kuch points do, ya kisi insaan ko dikhao; sirf naam se do patients kabhi mat jodo.

## Hal tak pahuncho

### Example 1: Meera, Mira aur Maira

`meera` awaaz se `mira` ban jaata hai, isliye `Mira` ke barabar hai. `maira` ka `a` rehta hai. Wo `mira` se ek letter lamba hai, par `mira` mein chaar letters hain, isliye chook wala rule band hai: alike nahi.

**Kyun ye example?** Chhote naamon mein lagbhag har letter ek doosra insaan bana deta hai.

### Brute force

Ek letter chhodkar ya do padosi badalkar key se jitne text bante hain, lambai ke lagbhag do guna, sab likho aur doosri key ko un mein dhoondho. Is par bharosa aasaan hai aur testing ke liye achha hai, par har jodi ke liye bahut saare text bante hain.

### Optimal

Dono naamon ke words ki list banao aur ginti alag ho to ruk jao. Do keys mein lambai, pehla aur aakhri letter dekho, phir pehle fark tak chalo. Ek key ek letter lambi ho to extra letter ke baad ka hissa barabar hona chahiye. Lambai barabar ho to agle do letters ulte hue aur baaki barabar hone chahiye.

## Code likho

Input padho, `alike` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) per pair of words hai aur extra space O(L) hai.

Aam galti: Ginti milaane se pehle words ko `zip` se jodna. `zip` chhote naam par ruk jaata hai, isliye `Sunita` har surname wali `Sunita` par jam jaata hai.

**Kaan aur haath ki chook maaf karo, par alag naam nahi.**
