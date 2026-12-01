## Samasya

**Kabir Sunday ke gully cricket match ka score ek slate par rakhta hai. Ek team, uske runs aur uske wickets ke liye program ko ek line chhapni hai: `<team> <runs>/<wickets>`.**

```text
Input:  Bijlee 124 3
Output: Bijlee 124/3
```

Pehle team ka naam aata hai, phir ek space, phir runs, ek slash, aur wickets.

## Samasya samjho

Koi bhi code type karne se pehle program ke teen hisse dhoondho: input, process, output.

> **Note:** Judge par output character-by-character check hota hai. Galat jagah ka space bhi ek galat character hai, bilkul galat digit ki tarah.

**Input.** Ek line me teen values, jo starter pehle hi padh chuka hai:

- `team`: English letters ka ek shabd, 1 se 10 letters lamba.
- `runs`: 0 se 999 tak ka ek poora number.
- `wickets`: 0 se 10 tak ka ek poora number.

Input ke baare me khud se kuch sawaal pucho.

- Kya team ke naam me space ho sakta hai, jaise `Royal Lions`? **Nahi.** Ye hamesha ek shabd hai.
- Kya runs 0 ho sakte hain? **Haan.** Jis team ne abhi tak score nahi kiya, uske 0 runs hain.
- Kya wickets 10 ho sakte hain? **Haan.** Tab team all out hai.
- Kya runs wickets se chhote ho sakte hain? **Haan.** Jaise 9 runs aur 10 wickets. Slate par order is baat par nahi tikta ki kaunsa number bada hai.

**Output.** Ek line. Ise tukde-tukde dekho:

1. Team ka naam, bilkul waisa jaisa type hua.
2. **Ek** space.
3. Runs.
4. Ek slash `/`, uske pehle ya baad koi space nahi.
5. Wickets.

**Process.** Yahan koi maths nahi hai. Hum bas teen values ko sahi order me, beech me sahi nishaan ke saath rakhte hain. Is sawaal ki skill order aur spacing hai.

Solution ki shakal ye hai:

```text
READ team, runs, wickets      (already done by the starter)
PRINT team + " " + runs + "/" + wickets
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain aur har ek ki slate line likhte hain.

**Udaharan 1:** `Bijlee 124 3` → `Bijlee 124/3`

Kyun ye example? Ye sample hai. Ye aam case dikhata hai: kuch runs aur kuch wickets.

**Udaharan 2:** `Toofan 87 10` → `Toofan 87/10`

Kyun ye example? Yahan wickets me 2 digits hain. Slash phir bhi 2 numbers ke theek beech me hai. Aur kuch nahi badalta.

**Udaharan 3:** `Tigers 0 10` → `Tigers 0/10`

Kyun ye example? Team 0 par all out hai. Jo program numbers ulat deta hai wo `Tigers 10/0` chhaapta hai, matlab 10 runs aur ek bhi wicket nahi gira. Ye bilkul alag match hai.

**Udaharan 4:** `A 0 0` → `A 0/0`

Kyun ye example? Ye sabse chhota input hai: 1 letter ka naam aur har jagah zero. Zero bhi asli value hai, aur use bhi chhapna hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Output me hamesha wahi 2 nishaan hain: naam ke baad ek space aur numbers ke beech ek slash.
- Runs hamesha wickets se pehle aate hain. India me cricket score aise hi likhte hain: "124 for 3" ko `124/3` likhte hain.
- Values jaisi hain waisi chhapti hain. Hum kuch jodte, ghatate ya compare nahi karte.

> **Note:** Kuch deshon me score pehle wickets ke saath likhte hain, jaise `3/124`. Hamari slate statement ka niyam maanti hai, aadat nahi. Order ke liye hamesha statement padho.

### Brute force

Sabse dhyaan wala tareeka hai line ko ek-ek character banana. Team ka har letter jodo, phir ek space, phir runs ka har digit, phir `/`, phir wickets ka har digit. Phir poori line chhaapo.

```text
out ← empty
FOR each letter c in team: add c to out
add " " to out
FOR each digit c in runs: add c to out
add "/" to out
FOR each digit c in wickets: add c to out
PRINT out
```

Ye sahi hai, par lamba hai. Har extra line typo ki ek aur jagah hai. Isse ek kaam ki baat dikhti hai: **output bas paanch tukde ek line me hai.**

### Optimal

Output paanch tukde ek line me hai, to paanchon tukde ek print statement me line se chhaap do. C++ me har tukda `<<` se `cout` me bhejo. Java me unhe `System.out.println` ke andar `+` se jodo. C me ek `printf` format `"%s %d/%d\n"` ke saath use karo.

```text
line ← team + " " + runs + "/" + wickets
PRINT line
```

**Ek galat raasta.** Bahut se beginners variables us order me likhte hain jis order me unhe yaad aate hain, statement ke order me nahi. Wo pehle wickets chhaapte hain: `cout << team << " " << wickets << "/" << runs`. Sample par ye `Bijlee 3/124` deta hai. Judge Wrong Answer kehta hai. **Seekh: output ka order statement se padho, aur variables bilkul usi order me likho.**

**Ek aur galat raasta.** Kuch log slash ke aas-paas space daal kar line ko "sundar" banate hain: `Bijlee 124 / 3`. Insaan ko ye theek lagta hai. Judge ke liye isme 2 extra characters hain, isliye ye galat hai. Judge sirf line ke bilkul end ke space maaf karta hai, beech ke kabhi nahi.

**Ek aur.** C me `printf("%s%d/%d\n", ...)` likhne se naam ke baad ka space chhoot jaata hai. Output `Bijlee124/3` ban jaata hai. Naam aur runs chipak jaate hain.

## Code likho

Code me asli kaam ek hi line ka hai. Submit se pehle ye check karo:

- Kya maine variables `team`, `runs` aur `wickets` use kiye, sample ke numbers nahi?
- Kya order team, runs, wickets hai?
- Kya team ke naam ke baad bilkul ek space hai?
- Kya slash numbers ke theek beech me hai, bina space?
- Kya maine kuch aur nahi chhapa, jaise `Score:` ya `Enter runs`?

[[code-tabs]]

> **Note:** Java me `team + " " + runs` chalta hai kyunki `String` ke saath `int` jodne par number text ban jaata hai. C++ me ya to tukde ek-ek karke `<<` se bhejo, ya numbers ko `to_string` se text banao.

## Jaancho aur seekho

Chalo sample `Bijlee 124 3` par code ka dry run karte hain.

[[visual:score-dry-run]]

| Kadam | team | runs | wickets | line | chhapa |
|---|---|---|---|---|---|
| read | `Bijlee` | 124 | 3 | – | – |
| build | `Bijlee` | 124 | 3 | `Bijlee 124/3` | – |
| print | `Bijlee` | 124 | 3 | `Bijlee 124/3` | `Bijlee 124/3` |

**Time complexity (samay) kya hai?** O(L), jahan L output line ki lambai hai. Line me zyada se zyada 10 letters, 1 space, 3 digits, 1 slash aur 2 digits hain, yaani zyada se zyada 17 characters. Inhe chhapne me kuch hi kadam lagte hain.

**Space complexity kya hai?** Agar pehle line banao to O(L). Agar tukde ek-ek karke `cout <<` ya `printf` se chhaapo, to extra jagah nahi lagti.

**Dilchasp observations.**

- Number aur shabd ek hi line me baith sakte hain. Print statement har number ko uske digits me badal deta hai.
- Wahi 3 values galat order me bilkul alag line bana deti hain. Order bhi matlab ka hissa hai.
- Jis test me runs aur wickets barabar hain, jaise `Hawa 5 5`, wo ulta order nahi pakad sakta. Isliye hidden tests bahut alag numbers bhi lete hain, jaise 0 aur 10.

**Aam galtiyan.**

- Runs se pehle wickets chhapna.
- Slash ke aas-paas space.
- Team ke naam ke baad space nahi.
- Variables ki jagah sample ke numbers type karna.
- `Score:` jaise extra shabd chhapna.

**Related sawaal.** `train-platform-board` try karo (ek line me ek shabd aur ek number), phir `chai-order-slip` (labels ke saath 3 line).

**Interview follow-up.** Agar slate par overs bhi dikhane hon, jaise `Bijlee 124/3 (18)`? Tab ek aur variable aur ek aur fixed tukda, brackets, jodna hai. Tareeka nahi badalta: tukdon ki list order me banao, phir unhe usi order me chhaapo.

> **Note:** Aise sawaal par judge Wrong Answer kahe to apna output aur expected output ek ke neeche ek likho. Unhe character-by-character milao. Fark aksar ek space ya ek ulti value ka hota hai.

**Tukdon ka order bhi jawab ka hissa hai: use statement se padho, phir bilkul wahi chhaapo.**
