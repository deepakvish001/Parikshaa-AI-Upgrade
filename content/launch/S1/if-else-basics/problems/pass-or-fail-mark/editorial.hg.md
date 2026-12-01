## Samasya

**Ek bachche ke quiz marks `m` hain (0 ≤ m ≤ 100). Agar `m` 33 ya usse zyada hai to `PASS` chhapo, nahi to `FAIL` chhapo.**

```text
Input:  72
Output: PASS
```

Code chhota hai: ek condition aur do prints. Asli seekh hai **boundary**. "33 ya usse zyada" wale shabd aapke code ka ek character tay karte hain, `>` ya `>=`, aur wahi ek character tay karta hai ki bilkul 33 laane wale bachche ke saath kya hoga.

## Samasya samjho

**Input.** Ek line me 1 poora number `m`. Starter ne use pehle se ek `int` me padh liya hai.

- Kya `m` 0 ho sakta hai? **Haan.** Ho sakta hai bachcha ek bhi sawaal sahi na kare.
- Kya `m` 100 ho sakta hai? **Haan**, poore marks.
- Kya `m` bilkul 33 ho sakta hai? **Haan**, aur wo bachcha **pass** hai. Statement ye do baar kehta hai.
- Kya decimals hain? **Nahi.** Marks poore numbers hain.

**Output.** Ek line par ek shabd: `PASS` ya `FAIL`, capital letters me.

**Process.** `m` ko 33 se compare karo. Agar `m` 33 ya usse zyada hai, to bachche ko badge milta hai. Agar `m` 32 ya usse kam hai, to nahi milta.

> **Note:** Code likhne se pehle statement ke har phrase ko operator me badlo. "33 ya usse zyada" aur "kam se kam 33" ka matlab `m >= 33` hai. "33 se zyada" ka matlab `m > 33` hai. "33 se kam" ka matlab `m < 33` hai. Ye sirf khud 33 par alag hote hain.

## Hal tak pahuncho

Chalo kuch answer sheets haath se jaanchte hain.

**Udaharan 1:** `72` → `PASS`

Kyun ye example? Ye pehla sample hai, aur pass mark se saaf upar hai. Koi bhi samajhdaar test, `m > 33` ya `m >= 33`, yahan PASS kehta hai. Isliye ye sahi aur galat program me fark nahi bata sakta.

**Udaharan 2:** `32` → `FAIL`

Kyun ye example? Ye doosra sample hai, aur 33 se 1 mark neeche hai. Ye `else` raasta dikhata hai. Yahan bhi `>` aur `>=` dono FAIL dete hain.

**Udaharan 3:** `33` → `PASS`

Kyun ye example? Ye boundary hai, aur akela mark jahan `>` aur `>=` alag jawab dete hain. `33 >= 33` true hai, par `33 > 33` false hai. Jis bachche ne mehnat karke bilkul 33 marks laaye, use badge milna hi chahiye.

**Udaharan 4:** `0` → `FAIL`

Kyun ye example? Ye sabse chhota mark hai. Ye check karta hai ki range ke neeche koi ajeeb baat na ho.

**Observations.**

- Marks 2 groups me bant te hain: 0 se 32 fail, aur 33 se 100 pass. 33 se ek comparison group bata deta hai.
- Ye 2 samples apne group ke kinare se door hain. Wo boundary test nahi karte. Ye test aapko khud jodna hai.
- 68 passing marks hain (33 se 100) aur 33 failing marks (0 se 32), kul 101 marks.

### Brute force

Har passing mark ki list banao, aur check karo ki `m` list me hai ya nahi.

```text
passing ← [33, 34, 35, ..., 100]
READ m
IF m is in passing:
    PRINT PASS
ELSE:
    PRINT FAIL
```

Ye sahi hai, aur boundary ko bahut saaf dikhata hai: list 33 se shuru hoti hai. Par ye 68 numbers ki list banata hai us sawaal ke liye jiska jawab ek comparison de deta hai. Agar pass mark 40 ho jaaye, to list dobara banani padegi.

### Optimal

```text
READ m
IF m >= 33:
    result ← PASS
ELSE:
    result ← FAIL
PRINT result
```

`72` ke liye condition `72 >= 33` true hai, isliye `result` `PASS` banta hai. `32` ke liye `32 >= 33` false hai, isliye `else` block chalta hai aur `result` `FAIL` banta hai. 2 blocks me se bilkul ek chalta hai.

**Ek galat mod.** `if (m > 33)`. Ye natural lagta hai, kyunki "pass hona" sunne me "pass mark se upar jaana" jaisa lagta hai. Ye 72 ke liye PASS aur 32 ke liye FAIL deta hai, isliye dono samples pass kar leta hai. Par 33 ke liye ye FAIL chhapta hai, aur pass mark tak pahuncha bachcha bina badge ghar jaata hai. Bug sirf ek input par rehta hai, isi liye samples ne use nahi dikhaya.

**Ek aur galat mod.** Condition ulti, par shabd nahi: `if (m < 33)` to `PASS` chhapo, `else` me `FAIL`. Ab har bachche ko ulta jawab milta hai. Agar condition ulto, to 2 blocks bhi badlo. Sahi ulta roop hai `if (m < 33)` to `FAIL` chhapo, `else` me `PASS`.

> **Note:** `m >= 33` aur `!(m < 33)` ka matlab ek hi hai, par humne abhi `!` nahi seekha. Abhi ke liye condition aise likho ki wo rule jaisi padhe: "agar marks kam se kam 33 hain, to pass".

## Code likho

Submit se pehle ye check karo:

- Kya meri condition `m >= 33` hai, `>=` ke saath, `>` nahi?
- Kya `if` block `PASS` chhapta hai aur `else` block `FAIL`?
- Kya maine `==`, `>=` aur `<` sahi use kiye, condition ke andar akela `=` nahi?
- Kya maine khud 33 test kiya, aur har taraf ek mark bhi?
- Kya dono shabd capital letters me hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `72` par dry-run karte hain.

[[visual:pass-fail-dry-run]]

| Input m | `m >= 33` | Kaunsa block chala | Output |
|---|---|---|---|
| 72 | true | if | PASS |
| 33 | true | if | PASS |
| 32 | false | else | FAIL |

Ye table is chapter ki sabse zaroori aadat hai: **3 inputs test karo**, ek har taraf saaf door aur ek bilkul boundary par. Beech wali row hi `>` ko pakadti hai.

**Time complexity (samay) kya hai?** O(1). Ek comparison aur ek print, marks chahe jo hon. Brute force 68 marks ki list banata hai; ye bhi fixed kaam hai, par bekaar ka kaam hai.

**Space complexity kya hai?** O(1): ek `int` aur ek chhota shabd.

**Dilchasp observations.**

- Yahi shape "kya bachcha kaafi bada hai?", "kya order kaafi bada hai?" aur "kya bag zyada bhaari hai?" ka jawab deta hai. Sirf number aur operator badalte hain.
- Agar pass mark fixed na hota balki input se padha jaata, maan lo `p`, to code `m >= p` hota. Aur kuch nahi badalta.
- 33 ki boundary ke 2 padosi matter karte hain: 32 aur 33. Dono test karo, aur operator test ho gaya.

**Aam galtiyan.**

- `>=` ki jagah `>`, jo bilkul 33 wale bachche ko fail kar deta hai.
- Condition ulat dena par blocks na badalna.
- `if (m >= 33)` ke turant baad `;`. Wo `if` ko wahin khatam kar deta hai, aur uske neeche ka block har bachche ke liye chalta hai.
- `Pass` ya `pass` chhapna. Judge ko bilkul `PASS` chahiye.

> **Note:** Jo program dono samples pass kare, wo abhi sahi program nahi hai. Yahan samples 72 aur 32 hain. Dono me se koi boundary ko nahi chhoota, isliye har baar apne tests me 33 jodo.

**Related problems.** `even-or-odd-token` comparison ki jagah remainder se 2-raasta choice karta hai. `voter-eligibility` me age 18 ke saath yahi `>=` trap hai, aur saath me exact sentences chhapne hain.

**Interview follow-up.** Maan lo school rule badal de: 33 ya zyada `PASS` hai, par 90 ya zyada `DISTINCTION`. Sirf `if` aur `else` se ise kaise likhoge? Ek tareeka: pehle `m >= 90` test karo; uske `else` block me `m >= 33` par doosra `if-else` rakho. `else` ke andar `if` allowed hai. Agle chapters me aap yahi idea `else if` se likhoge.

**"33 ya usse zyada" ko `m >= 33` me badlo, aur hamesha khud boundary mark test karo.**
