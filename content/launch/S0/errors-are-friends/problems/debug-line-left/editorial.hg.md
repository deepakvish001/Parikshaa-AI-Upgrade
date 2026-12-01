## Samasya

**Patwari ki record line `Plot: <length> by <width>` honi chahiye. Starter ka program chalta hai, par ek debug line jo helper hatana bhool gaya, sabse pehle chhap jaati hai. Use dhoondho aur theek karo.**

```text
Input:  40 25
Output: Plot: 40 by 25
```

Helper ne achha kaam kiya tha: values check karne ke liye unhe chhaapa. Wo debugging ka aakhri kadam bhool gaya, yaani debug line hatana.

## Samasya samjho

Ye "bug theek karo" wala sawaal hai. Starter ek poora program hai jo compile hota hai aur chalta hai. Phir bhi judge Wrong Answer kehta hai, matlab output kahin na kahin expected output se alag hai. Humara pehla kaam ye dekhna hai ki kahan.

> **Note:** Debugging ka ek aakhri kadam hai jo log bhool jaate hain: submit se pehle har debug line delete karo. Normal output par debug print aapke jawab ka hissa ban jaata hai.

**Input.** Ek line me 2 whole numbers: `length` aur `width`, dono 1 se 1000 tak. Starter ne inhe pehle hi padh liya hai. Wo hissa sahi hai.

**Output.** Bilkul ek line: `Plot: `, length, ` by `, width. Length hamesha pehle aati hai, chahe wo chhota number ho.

**Starter.** Ye C++ version hai. Baaki languages me bhi yahi lines hain.

```cpp
cout << "DEBUG length=" << length << " width=" << width << "\n";
cout << "Plot: " << length << " by " << width << "\n";
```

Tareeke ka pehla kadam: starter ko sample `40 25` par chalao aur milao.

| Line | Expected | Starter chhaapta hai |
|---|---|---|
| 1 | `Plot: 40 by 25` | `DEBUG length=40 width=25` |
| 2 | (kuch nahi) | `Plot: 40 by 25` |

Debug line ki values sahi hain: 40 aur 25. To padhna theek hai. Problem ye hai ki ye line hai hi kyun. Ye `cout` me jaati hai, yaani normal output me, aur judge normal output milata hai. Line 1 galat hai, to jawab galat hai.

## Hal tak pahuncho

Chalo kuch plots ka sahi output nikaalte hain, aur dekhte hain starter kya chhaapta hai.

**Udaharan 1:** `40 25` → `Plot: 40 by 25`. Starter pehle debug line chhaapta hai.

Kyun ye example? Ye sample hai. Humari comparison table isi se bani, aur usne faltu line turant dikha di.

**Udaharan 2:** `12 300` → `Plot: 12 by 300`.

Kyun ye example? Yahan length width se chhoti hai. Jo fix line ko "saaf" karke bada number pehle rakh de, wo yahan toot jaayega. Order hamesha length, phir width hai.

**Udaharan 3:** `50 50` → `Plot: 50 by 50`.

Kyun ye example? Ye square plot hai. Agar galti se length aur width ulat do, tab bhi output sahi dikhta hai. Ek akela square test swap nahi pakad sakta, isliye alag sides wale tests bhi chahiye.

**Udaharan 4:** `1000 1` → `Plot: 1000 by 1`.

Kyun ye example? Isme sabse badi aur sabse chhoti value hai. Dono `int` me aaram se aati hain, aur line me numbers ke aas-paas koi extra space nahi hai.

**Observations.**

- Starter ki `Plot:` wali line pehle se sahi hai. Sirf debug line galat hai.
- Debug line har test fail karti hai, kyunki wo har baar chhapti hai.
- Output ki 2 streams hain. Normal output (`cout`, `System.out`, `print`, `printf`, `console.log`) judge check karta hai. Error stream (`cerr`, `System.err`) nahi.

Lesson ka tareeka, ek baar phir:

1. Sample par chalao.
2. Line by line milao.
3. Wo code line dhoondho jo pehli galat line chhaapti hai.
4. Ek cheez theek karo.
5. Dobara chalao aur milao.

### Brute force

Brute force tareeka hai poora starter delete karke program shuru se dobara likhna: 2 numbers padho, record line chhapo.

```text
READ length, width
PRINT "Plot: " + length + " by " + width
```

Ye chalta hai, par isme asli risk hai. Print line dobara type karte waqt naya bug ho sakta hai, jaise width pehle likh dena. Bilkul yahi galat solution hum test karte hain. Dobara likhne me wo hissa bhi phenk dete ho jo pehle se sahi tha.

### Optimal

Optimal tareeka targeted fix hai. Table ne bataya ki faltu line `DEBUG` se shuru hoti hai. Code me `DEBUG` search karo. Ek hi line hai. Use delete karo aur baaki kuch mat chhuo.

```text
READ length, width                        (already done)
PRINT "Plot: " + length + " by " + width  (unchanged)
```

Sample dobara chalao. Output ek line hai, `Plot: 40 by 25`. Doosra sample bhi chalao.

**Agar phir bhi values dekhni hain.** Unhe normal output par mat chhapo. Error stream par chhapo:

- C++: `cerr << "DEBUG length=" << length << "\n";`
- Java: `System.err.println("DEBUG length=" + length);`

Studio error stream alag dikhata hai, aur judge use ignore karta hai. Phir bhi submit se pehle wo lines delete karo, taaki code saaf rahe.

**Ek galat raasta.** Kuch learners debug line ko jawab ke neeche khiska dete hain. Ab line 1 sahi hai, par doosri line `DEBUG length=40 width=25` hai. Judge 1 line chahta hai aur use 2 milti hain: Wrong Answer. **Seekh: debug line khiskaane se wo hatti nahi.**

**Ek aur galat raasta.** Learner dono lines delete karke jawab jaldi me `Plot: <width> by <length>` type kar deta hai. Ye `50 50` par theek dikhta hai aur `40 25` par fail hota hai. Isiliye hum rewrite se zyada targeted fix pasand karte hain.

## Code likho

Theek kiya program bina debug line wala starter hai. Submit se pehle ye check karo:

- Kya maine `DEBUG` search karke har aisi line delete ki?
- Kya length pehle aur width baad me chhapi?
- Kya shabd ` by ` hai, dono taraf ek-ek space ke saath?
- Kya fix ke baad dono samples chalaye?

[[code-tabs]]

> **Note:** Har debug line `DEBUG` se shuru karo. Tab submit se pehle ek search sab dhoondh leta hai, lambe program me bhi.

## Jaancho aur seekho

Chalo theek kiye code ka sample `40 25` par dry run karte hain.

[[visual:plot-record-dry-run]]

| Kadam | length | width | line | chhapa |
|---|---|---|---|---|
| read | 40 | 25 | – | – |
| build | 40 | 25 | `Plot: 40 by 25` | – |
| print | 40 | 25 | `Plot: 40 by 25` | `Plot: 40 by 25` |

**Time complexity (samay) kya hai?** O(1). Hum 2 numbers padhte hain aur ek chhoti line chhaapte hain, values kuch bhi hon.

**Space complexity kya hai?** O(1). Do numbers aur ek chhoti line.

**Dilchasp observations.**

- Testing ke waqt debug line kaam ki thi. Bug tab bani jab wo normal output par reh gayi.
- Debug line ki values ne bataya ki padhna sahi tha. Debug print isi ke liye hota hai.
- Square plot swap ko chhupa deta hai. Achhe tests alag variables ke liye alag values lete hain.

**Aam galtiyan.**

- Debug line delete karne ki jagah khiskaana.
- Galat line par `cout` ko `cerr` karna, yaani jawab wali line par.
- Jawab dobara type karke length aur width ulat dena.
- Code me kahin aur doosri debug line chhod dena.

**Related sawaal.** `prompt-text-removed` try karo (faltu prompt line, isi tarah ka bug), phir `tiffin-share-zero-divide` (aisa bug jo program ko crash karta hai).

**Interview follow-up.** "Debugger ke bina debug kaise karte ho?" Jahan shak ho wahan variables error stream par chhapo, unhe haath se nikaali values se milao, aur kaam hone par prints hata do.

> **Note:** Apni galti-diary me likho: "debug print `cout` par reh gaya". Phir niyam jodo: debug sirf `cerr` ya `System.err` se.

**Debug line bug dhoondhne me madad karti hai, phir use jaana hi hai: debug error stream par, submit se pehle delete.**
