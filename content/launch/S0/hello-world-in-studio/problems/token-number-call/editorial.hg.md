## Samasya

**Sinnar ki Annapurna ration shop parivaaron ko token number se bulaati hai. Number pehle se `t` me padha hua hai. Speaker ko ek line me `Token <t>, please come to counter 1.` bolna hai.**

```text
Input:  7
Output: Token 7, please come to counter 1.
```

Number fixed shuruaat `Token ` aur fixed ant `, please come to counter 1.` ke beech jaata hai.

## Samasya samjho

Pehle 2 sawaalon me variable ek shabd tha. Yahan wo ek number hai. Output me isse bahut kam badalta hai, par do naye jaal aate hain: number ke aas-paas extra spaces, aur uske aage zero.

> **Note:** Output me number bas uske digits hain. Number 7 ek character `7` ki tarah chhapta hai. Wo `07` ya `007` nahi hai, chahe dukaan ka display aisa dikhe.

**Input.** Ek line me ek integer: token number. Starter ne ise pehle hi `t` naam ke integer variable me padh liya hai.

- Sabse chhota token kya hai? **1.** Token 1 se shuru hote hain, 0 se nahi.
- Sabse bada kya hai? **999.** Isliye `t` me 1, 2 ya 3 digits hain.
- Kya isme sign ya aage zero ho sakte hain, jaise `+7` ya `007`? **Nahi.** Input sirf saade digits hai.

**Output.** Ek line. Ise tukde-tukde dekho:

1. `Token`, capital `T` ke saath, phir **ek** space.
2. Number `t`, aage koi zero nahi.
3. Number ke turant baad comma `,`, usse pehle koi space nahi.
4. Ek space, phir `please come to counter 1`.
5. Bilkul aakhir me full stop `.`.

**Process.** Kuch nahi. Hum fixed text, number, aur phir fixed text chhaapte hain. Counter hamesha 1 hai, isliye sirf `t` badalta hai.

Solution ki shakal ye hai:

```text
READ t               (already done by the starter)
PRINT "Token " + t + ", please come to counter 1."
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `7` → `Token 7, please come to counter 1.`

Kyun ye example? Ye pehla sample hai. Ye number ke turant baad comma aur aakhir ka full stop dikhata hai.

**Udaharan 2:** `1` → `Token 1, please come to counter 1.`

Kyun ye example? Ye sabse chhota token hai. Ab line me digit 1 do baar hai: ek `t` se aur ek fixed counter se. Sirf pehla input se aata hai.

**Udaharan 3:** `100` → `Token 100, please come to counter 1.`

Kyun ye example? Ye zero par khatam hota hai. Number ke ant ke zero asli digits hain aur rehne chahiye. Sirf aage ke zero galat hain.

**Udaharan 4:** `999` → `Token 999, please come to counter 1.`

Kyun ye example? Ye sabse bada token hai. Ye `int` me aaram se aata hai, isliye koi khaas type nahi chahiye.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Output input number hai, dono taraf same fixed text ke saath.
- Output ki lambai `t` ke digits ki ginti plus 33 hai.
- Counter number 1 fixed text ka hissa hai. Ye kabhi input se nahi aata.

### Brute force

Sabse seedha tareeka token ko number maanta hi nahi. Use wahi text rakho jo padha, jaise `"7"`. Phir line ek-ek character karke banao: `Token ` ke 6 characters, text ka har digit, phir fixed ant ka har character. Result chhapo.

```text
out ← empty
FOR each character c in "Token ": add c to out
FOR each digit c in token_text: add c to out
FOR each character c in ", please come to counter 1.": add c to out
PRINT out
```

Ye sahi hai, aur ye dikhata hai ki number chhapna matlab uske digits chhapna. Par ye lamba hai, aur har loop galti ki ek jagah hai.

### Optimal

Har language text ke bagal me number chhaap sakti hai. Python me `"Token "`, `str(t)` aur fixed ant ko `+` se jodo. Java me `+` khud `t` ko text bana deta hai. C me `printf` ke saath `%d` use karo. C++ me tukde `<<` se `cout` me bhejo, ya `to_string(t)` se jodo.

```text
line ← "Token " + t + ", please come to counter 1."
PRINT line
```

**Ek galat raasta.** Python me beginner likhta hai `print("Token", t, ", please come to counter 1.")`. Saaf dikhta hai. Par `print` apne items ke beech ek space daalta hai. Output `Token 7 , please come to counter 1.` aata hai, comma se pehle space ke saath. Judge Wrong Answer kehta hai. **Seekh: jab comma number se chipakna chahiye, tukde khud jodo, ya f-string use karo.**

**Ek aur galat raasta.** Ration shop ka display aksar `007` dikhata hai. Isliye C beginner `printf("Token %03d, ...", t)` likhta hai. `%03d` number ko zero se 3 digit tak bharta hai. Token 7 `Token 007,` ban jaata hai. Ye 100 se 999 tak ke token par pass hota hai aur har chhote token par fail.

**Ek aur.** Sample copy karna, `Token 7, please come to counter 1.`, pehla sample pass karta hai aur har doosra test fail.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hai. Submit se pehle ye check karo:

- Kya maine variable `t` use kiya, sample ka 7 nahi?
- Kya `Token` aur number ke beech bilkul ek space hai?
- Kya comma number ke turant baad hai, usse pehle koi space nahi?
- Kya maine number saada chhapa, bina `%03d` ya kisi padding ke?
- Kya aakhir me full stop hai, aur counter 1 hai?

[[code-tabs]]

> **Note:** Python me `print(a, b)` `a` aur `b` ke beech ek space jodta hai. Bahut se outputs me ye kaam ka hai, par tab nahi jab comma ya full stop kisi value se chipakna ho. Tab `+` ya f-string jaise `f"Token {t}, ..."` use karo.

## Jaancho aur seekho

Chalo sample `7` par code ka dry run karte hain.

[[visual:token-dry-run]]

| Kadam | t | line | chhapa |
|---|---|---|---|
| read | `7` | – | – |
| build | `7` | `Token 7, please come to counter 1.` | – |
| print | `7` | `Token 7, please come to counter 1.` | `Token 7, please come to counter 1.` |

**Time complexity (samay) kya hai?** O(1). Number me zyada se zyada 3 digits hain aur fixed text kabhi nahi badalta, isliye har token ke liye kaam utna hi chhota hai.

**Space complexity kya hai?** O(1). Judi hui line me zyada se zyada 36 characters hain.

**Dilchasp observations.**

- Output me text aur number aaraam se mil jaate hain. Judge sirf characters dekhta hai.
- Number ke ant ke zero asli hain. Aage ke zero kabhi nahi chhapte jab tak statement na kahe.
- Value ke aas-paas spaces Python me beginners ka sabse aam output bug hai.

**Aam galtiyan.**

- Comma se pehle space, commas wale `print` se.
- Token ke aage zero: `007`.
- Aakhir ka full stop chhoot gaya.
- `t` ki jagah sample ka token chhaapna.

**Related sawaal.** Agla `roll-call-present` try karo: bada number aur comma ki jagah colon. `namaste-board` par wapas jaakar line ke beech ek shabd aur line ke beech ek number ko milao.

**Interview follow-up.** Agar dukaan me 3 counter hon, aur token bataye ki kaunsa, to? Tab input me ek doosra number hoga, aur aap use fixed 1 ki jagah chhapoge. Ek line me do values aap `train-platform-board` me dekhoge.

> **Note:** Jab number wali line par Wrong Answer aaye, to pehle number ke bilkul bagal ke characters dekho. Zyaadatar bugs wahin rehte hain.

**Output me number bas uske digits hain: uske aas-paas space tabhi jab format me ho, aur aage koi zero nahi.**
