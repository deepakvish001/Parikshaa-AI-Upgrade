## Samasya

**School magazine ke liye ek sher ulta type ho gaya. Input me 2 line hain, har ek me space hain. Dono lines poori padho aur ulte kram me chhapo: pehle line 2, phir line 1.**

```text
Input:
but the old neem tree still gives shade
the sun is hot on the school ground
Output:
the sun is hot on the school ground
but the old neem tree still gives shade
```

Isme koi hisaab hai hi nahi. Poora sawaal ek hi baat hai: space wali line ko kaise padho, bina uska koi hissa khoye?

## Samasya samjho

Pehle reading table banao.

| Value | Kahan | Type | Space? |
|---|---|---|---|
| first | line 1 | poori line | haan |
| second | line 2 | poori line | haan |

- Har line me 1 se 80 characters hain.
- Line me letters, digits, punctuation aur space ho sakte hain, lagaatar 2 space bhi. Line kabhi space se shuru ya khatam nahi hoti.
- Padhne ke liye koi number nahi hai, isliye yahan na `int` hai na `long long`. `Room 12 opens at 9` jaisi line bhi bas text hai.

**Output.** 2 line: input ki doosri line, phir input ki pehli line, har ek bilkul waisi jaisi type hui thi.

> **Note:** **Word** read (`cin >> s`, `in.next()`, `scanf("%s")`) pehle space par ruk jaata hai. **Line** read (`getline`, `in.nextLine()`, `fgets`) sirf line ke end par rukta hai. Jab statement kahe ki value me "space ho sakte hain", tab aapko line read chahiye.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `but the old neem tree still gives shade` / `the sun is hot on the school ground` → wahi 2 line, ulti.

Kyun ye example? Ye pehla sample hai. Dono lines me bahut words hain, isliye word read sirf `but` aur `the` rakhta hai, aur output saaf toot jaata hai.

**Udaharan 2:** `and Maa says, "Come home by 7."` / `When the street lights come on,` → `When the street lights come on,` / `and Maa says, "Come home by 7."`

Kyun ye example? Isme comma, quotes, full stop aur ek digit hai. Line read har character copy karta hai. Isme kuch bhi khaas nahi.

**Udaharan 3:** `Jai` / `Ho` → `Ho` / `Jai`

Kyun ye example? Har line ek word hai. Yahan word read bhi sahi jawab chhaapta hai. Isliye ek word wali lines ka test kabhi saabit nahi kar sakta ki aapka line read chalta hai.

**Udaharan 4:** `two  spaces  here` / `x` → `x` / `two  spaces  here`

Kyun ye example? Isme lagaatar 2 space hain. Agar aap words padh kar unhe ek-ek space se wapas jodte ho, to ek space kho jaata hai aur judge ko alag line dikhti hai.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Reads ka kram input ka kram hai: line 1, phir line 2. Sirf prints ulte hain.
- Lines se pehle koi number nahi hai. Isliye koi bachi newline nahi, aur is sawaal me koi empty-line trap nahi.

### Brute force

Sabse seedha tareeka ek baar me ek character padhta hai. Ye har character ko `first` me jodta hai jab tak newline na mile. Phir `second` ke liye yahi karta hai.

```text
first ← ""
REPEAT: c ← next character; IF c is a newline: STOP; first ← first + c
second ← ""
REPEAT: c ← next character; IF c is a newline: STOP; second ← second + c
PRINT second
PRINT first
```

Line read andar se bilkul yahi karta hai. Ise ek baar dekhna kaam ka hai, par ye lamba hai, aur isme loops hain jo aapne abhi nahi seekhe. Har language ye pehle se ek call me deti hai.

### Optimal

Har line ke liye ek line read use karo:

```text
first  ← read a whole line
second ← read a whole line
PRINT second
PRINT first
```

**Ek galat raasta.** C++ me learner `cin >> first >> second;` likhta hai. Ye 2 **words** padhta hai: `but` aur `the`, dono line 1 se. Program `the` aur phir `but` chhaapta hai. Ye line 2 ko dekhta tak nahi. **Seekh: word read space par rukta hai, isliye wo space wali line kabhi nahi padh sakta.**

**Ek aur galat raasta.** C me learner `fgets` se padhta hai aur `printf("%s\n%s\n", second, first)` se chhaapta hai. Par `fgets` har line ke end ki newline rakhta hai. To output ko ek newline string se aur ek format se milti hai, aur dono lines ke beech ek khaali line aa jaati hai. Ilaaj hai newline kaat dena: `first[strcspn(first, "\n")] = '\0';`.

> **Note:** JavaScript me `split(/\s+/)` har space aur newline par kaat-ta hai, isliye ye words deta hai, lines nahi. Lines ke liye sirf `"\n"` par split karo. Python me `sys.stdin.read().split()` bhi words deta hai; `split("\n")` lines deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya maine 2 **lines** padhi, 2 words nahi?
- Kya maine pehle line 2 aur phir line 1 chhapi?
- C me, kya har buffer kaafi bada hai (kam se kam 82 characters: 80, newline, end mark) aur kya maine `fgets` ki rakhi newline hatayi?
- JavaScript aur Python me, kya maine sirf `"\n"` par split kiya?
- Kya maine har line bilkul copy ki, har space aur punctuation ke saath?

[[code-tabs]]

> **Note:** Java me `in.nextLine()` agli line poori deta hai. Kyunki isse pehle kuch nahi padha gaya, skip karne ko kuch nahi hai, aur doosri call seedha line 2 deti hai.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:couplet-dry-run]]

| Kadam | first | second | chhapa |
|---|---|---|---|
| read-first | `but the old neem tree still gives shade` | – | – |
| read-second | `but the old neem tree still gives shade` | `the sun is hot on the school ground` | – |
| print-second | wahi | wahi | `the sun is hot on the school ground` |
| print-first | wahi | wahi | 2 line, ulti |

Ab `cin >> first >> second` ke liye table dobara chalao. Pehli row me `first` hai `but`. Doosri row me `second` hai `the`, ab bhi line 1 se. Line 2 kabhi padhi hi nahi jaati. Shuru ki rows me ek galat read chupchaap poora output tay kar deta hai.

**Time complexity (samay) kya hai?** O(L), jahan L 2 lines ki kul lambai hai (zyada se zyada 160 characters). Har character ek baar padha aur ek baar chhapa jaata hai.

**Space complexity kya hai?** 2 strings ke liye O(L).

**Dilchasp observations.**

- Sirf line reads space rakhte hain. Word reads, `split()` aur `scanf("%s")` sab unhe phenk dete hain.
- Ek word wali lines har word-read bug chhupa deti hain. Aapke apne tests me hamesha space hone chahiye.
- C me `fgets` ki rakhi newline ek asli character hai. Use chhapne se asli khaali line aati hai.

**Aam galtiyan.**

- Space wali line ke liye `cin >> s` ya `in.next()`.
- `fgets` ke baad newline hatana bhool jaana.
- JavaScript ya Python me saare spaces par split karna.
- Lines ko input ke kram me chhapna, ulatna bhool jaana.

**Related sawaal.** Wapas `form-fields-reorder` par jao, jahan line read theek ek number ke baad aata hai aur empty-line trap dikhta hai. Phir `values-across-lines` try karo, ulta case, jahan numbers bikhri lines par hain aur aapko line by line **nahi** padhna chahiye.

**Interview follow-up.** Agar input ki pehli line ek number hoti, lines ki ginti, aur phir 2 line? Tab pehla line read theek ek number read ke baad aata. C++ me aapko `getline(cin >> ws, first)` chahiye hota. Wahi code sahi ya galat ho sakta hai, is par nirbhar ki theek pehle kya padha gaya.

> **Note:** Har line read se pehle ek read peeche dekho. Agar wo number ya word read tha, to ek newline intezaar kar rahi hai; pehle use skip karo.

**Jis value me space ho sakte hain use line read chahiye; yahan sirf prints ka kram badalta hai, reads ka kram kabhi nahi.**
