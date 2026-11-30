## Samasya

**Gyan Deep Public School me 6-B ki class teacher Mrs. Fernandes har naye student ko attendance register me likhti hain. Register me pehle surname aata hai, phir comma, phir first name. ID card par poora naam normal tareeke se likha jaata hai. Ek first name aur ek surname diya hai, dono line chhapo.**

```text
Input:  Kabir Malhotra
Output: Malhotra, Kabir
        Kabir Malhotra
```

Dono line me wahi 2 shabd aate hain. Sirf unka order aur punctuation badalta hai.

## Samasya samjho

Ye chapter ke pehle sawaal jitna aasaan lagta hai. Hai nahi. Yahan trap koi chhoota character nahi, balki **ulta variable** hai.

> **Note:** Jab program me ek hi tarah ke 2 variables hon, jaise 2 naam, to computer ko nahi pata ki aapka matlab kaunsa tha. Wo bilkul wahi karta hai jo aapne likha. Agar aapne galat order me likha, to wo galat order me chhapega, bina kisi error ke.

**Input.** Ek line me 2 shabd, beech me ek space. Starter ne inhe pehle hi 2 variables me padh liya hai: `first` (first name) aur `surname`.

- Kya koi shabd khaali ho sakta hai? **Nahi.** Har ek me 1 se 15 letters hain.
- Kya isme space ya digit ho sakte hain? **Nahi.** Sirf English letters, `a` se `z` aur `A` se `Z`.
- Kya 2 shabd same ho sakte hain, jaise `Ram Ram`? **Haan.** Tab dono order ek jaise dikhte hain, par program phir bhi sahi hona chahiye.
- Kya hum case badlein, jaise `kabir` se `Kabir`? **Nahi.** Har shabd bilkul waisa hi chhapo jaisa type hua.

**Output.** Bilkul 2 line.

1. Line 1 (register): surname, uske turant baad comma `,`, phir **ek** space, phir first name.
2. Line 2 (ID card): first name, phir ek space, phir surname. Yahan comma nahi.

**Process.** Hum sirf 2 variables ko jamaate hain. Par unhe 2 alag order me jamaana hai, aur galti yahin chhupi hai.

Ek kachcha plan:

```text
READ first, surname      (already done by the starter)
PRINT surname + ", " + first
PRINT first + " " + surname
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain. Dekhne se pehle har output zor se bolo.

**Udaharan 1:** `Kabir Malhotra` → `Malhotra, Kabir` aur `Kabir Malhotra`

Kyun ye example? Ye sample hai. Ye 2 naam bahut alag hain, isliye ulta order turant dikh jaata hai.

**Udaharan 2:** `A B` → `B, A` aur `A B`

Kyun ye example? Ye sabse chhota input hai: har naam me sirf 1 letter. Ye dikhata hai ki comma surname ke baad hi aata hai, chahe surname ek hi letter ka ho.

**Udaharan 3:** `Ram Ram` → `Ram, Ram` aur `Ram Ram`

Kyun ye example? Dono shabd same hain. Ulte order wala program bhi ye test pass kar leta hai. To ye test akela kabhi ulta order nahi pakad sakta. Isiliye judge alag-alag naamon wale bahut se tests chalata hai.

**Udaharan 4:** `Lakshminarayana Iyer` → `Iyer, Lakshminarayana` aur `Lakshminarayana Iyer`

Kyun ye example? First name me 15 letters hain, jo maximum hai. C me bahut chhota char array ise kaat dega.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Har output line dono variables ko bilkul ek-ek baar use karti hai.
- Line 1 me 2 naamon ke kul letters se 2 characters zyada hain (comma aur space). Line 2 me 1 zyada (space).
- Fixed text bahut chhota hai: line 1 par `, ` aur line 2 par ` `. Baaki sab variables se aata hai.

### Brute force

Ek bilkul seedha tareeka hai output ko ek-ek character banana. Surname ka har letter jodo, phir `,`, phir ek space, phir first name ka har letter, phir newline. Line 2 ke liye yahi ulte order me karo.

```text
out ← empty
FOR each letter c in surname: add c to out
add ", " to out
FOR each letter c in first: add c to out
add newline to out
FOR each letter c in first: add c to out
add " " to out
FOR each letter c in surname: add c to out
add newline to out
PRINT out
```

Ye sahi hai, par isme 4 loops hain ek aise kaam ke liye jisme ek bhi loop nahi chahiye. Zyada lines matlab galti se kuch ulta karne ki zyada jagah.

### Optimal

Har line bas 3 tukde ek line me hai. Unhe jodo aur chhapo. Har line ka naam uske kaam par rakho, taaki order check karna aasaan ho: line 1 ke liye `register` aur line 2 ke liye `full`.

```text
register ← surname + ", " + first
full ← first + " " + surname
PRINT register
PRINT full
```

**Ek galat raasta.** Bahut se beginners line 1 ko `first + ", " + surname` likhte hain. Unki aankh "first name, surname" padhti hai, kyunki hum naam aise hi bolte hain. Program `Kabir, Malhotra` chhaapta hai. Compile hota hai, chalta hai, aur judge Wrong Answer kehta hai. **Seekh: apne code me variable ke naam dheere, ek-ek karke padho, aur output format se milao.**

**Ek aur galat raasta.** Kuch log comma chhod dete hain aur `Malhotra Kabir` chhaapte hain. Order sahi hai, par register format me surname ke turant baad `,` chahiye.

> **Note:** Is tarah ke bug ke liye achhi aadat: submit se pehle apni print line ke har variable par ungli rakho aur bolo usme kya hai. "Surname, comma, space, first name." Agar jo bola wo format se match nahi karta, to theek karo.

## Code likho

Code chhota hai. Checklist zyada zaroori hai:

- Kya line 1 `surname` se shuru hoti hai, `first` se nahi?
- Kya comma surname ke turant baad hai, aur uske baad bilkul ek space?
- Kya line 2 `first` se shuru hoti hai, ek space ke saath aur bina comma?
- Kya maine bilkul 2 line chhapi aur kuch nahi, jaise `Enter name`?
- C me, kya dono char arrays 15 letters aur end marker ke liye kaafi bade hain? (32 safe hai.)
- C++ me, kya maine variable ka naam `register` rakhne se bacha? Wahan ye reserved word hai, isliye C++ code `reg` use karta hai.

[[code-tabs]]

> **Note:** C me `printf("%s, %s\n", surname, first)` `%s` ki jagahon ko baayen se daayen bharta hai. Pehla `%s` text ke baad wali pehli value leta hai. 2 values ulti karo to output me naam ulte ho jaate hain.

## Jaancho aur seekho

Chalo sample `Kabir Malhotra` par code ka dry run karte hain.

[[visual:register-dry-run]]

| Kadam | first | surname | nayi value | chhapa |
|---|---|---|---|---|
| read | `Kabir` | `Malhotra` | – | – |
| register | `Kabir` | `Malhotra` | `Malhotra, Kabir` | – |
| full | `Kabir` | `Malhotra` | `Kabir Malhotra` | – |
| print | `Kabir` | `Malhotra` | – | `Malhotra, Kabir` phir `Kabir Malhotra` |

**Time complexity (samay) kya hai?** O(L), jahan L kul letters ki sankhya hai (zyada se zyada 30). Hum har letter do baar chhaapte hain, jo phir bhi O(L) hai.

**Space complexity kya hai?** 2 judi hui lines ke liye O(L). Agar tukde seedhe chhaapo, to extra jagah nahi lagti.

**Dilchasp observations.**

- Jis test me dono naam same hon, wo ulta order nahi pakad sakta. Achhe tests alag variables ke liye alag values rakhte hain.
- Program ko nahi pata "surname" ka matlab kya hai. Variable ka naam sirf aapki, padhne wale ki, madad karta hai. Isiliye achhe naam zaroori hain.
- Wahi 2 shabd bahut se output bana sakte hain. Format tay karta hai ki kaunsa sahi hai.

**Aam galtiyan.**

- Line 1 par `first` aur `surname` ulte kar dena.
- Comma chhoot gaya, ya comma se pehle space (`Malhotra , Kabir`).
- Line 2 par bhi comma laga dena.
- Dono ko ek hi line me chhapna.
- Kisi naam ka case badal dena.

**Related sawaal.** Fixed-order layout se milaane ke liye `exam-hall-ticket` par wapas jao, phir `price-tag-rupees` try karo, jahan trap ek number ke aas-paas ka punctuation hai.

**Interview follow-up.** Agar input me middle name bhi ho, aur register ko `Malhotra, Kabir Singh` chahiye to? Aap ek teesra variable padhoge aur use first name ke baad rakhoge. Skill wahi hai: pehle tukdon ka order tay karo, phir likho.

> **Note:** Apni galti-diary me "variables ka galat order" likho. Ye agle chapters me phir aayega, jaise jab aap 2 numbers swap karoge ya function ko values galat order me doge.

**Wahi variables, alag order: format tay karta hai, isliye apni print line ek-ek variable karke padho.**
