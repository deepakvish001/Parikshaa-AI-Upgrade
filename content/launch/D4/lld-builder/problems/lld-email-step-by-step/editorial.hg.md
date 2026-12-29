## Samasya

**Email ke hisse kisi bhi kram mein jama karo aur ek jaanche hue step mein email banao.**

```text
Input               Output
6                   to asha meena cc ravi subject exam body bring-pens
subject a exam
to a asha
cc a ravi
line a bring-pens
to a meena
build a
```

Subject, receivers, copy aur line mile jule aate hain. Builder har ek ko uske field mein rakhta hai, isliye calls ka kram maayne nahi rakhta, sirf dono receivers ka kram rakhta hai.

## Samasya samjho

- Builder adhoora email hai, `Email` poora. Aadha bana `Email` kabhi kisi ke haath mein nahi aata.
- Jama karne wala har method builder return karta hai, isliye chain ek vaakya jaisi padhi jaati hai.
- Har builder ki apni lists hain, kyunki kai drafts ek saath khule hain.

> **Note:** Ye builder pattern ka sabse chhota roop hai.

## Hal tak pahuncho

### Example 1: hostel office ko ek note

Ek draft lo. `line("leak")` rakh liya jaata hai, aur `build()` mana karta hai kyunki paane wala koi nahi. `to("warden")` judta hai, aur `build()` warden ke naam email deta hai, subject `no-subject` aur body leak.

**Kyun ye example?** Beech ka inkaar dikhata hai ki builder ko apni cheezein sambhal kar rakhni hain.

### Brute force

Har jagah `Email(to, cc, subject, lines)` call karo. Phir har caller chaar variables rakhta hai, default subject yaad rakhta hai aur jaanch dohrata hai. Koi ek use bhool jaayega.

### Optimal

Builder ko naamon ki do lists, lines ki ek list aur ek subject do jo `no-subject` se shuru hota hai. Chaaron chhote methods sirf rakhte hain. `build()` pehle receivers jaanchta hai, phir sab kuch constructor ko deta hai. Wo sirf padhta hai, isliye safal hone ke baad ya inkaar ke baad phir call ho sakta hai.

```text
   program
      |  to, cc, subject, line   (each returns the builder)
      v
  EmailBuilder -------- build() --------> Email
  to[], cc[], lines[]      |              show()
  subject                  |
                           +--> refused when to[] is empty
```

## Code likho

Ek `EmailBuilder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a build hai aur extra space O(p) hai.

Aam galti: Lists ko object ke bajaye class par rakhna. Ek draft ke saath sab sahi dikhta hai. Do ke saath doosra email pehle wale receivers ko bhi chala jaata hai.

**Khul kar jama karo, ek baar jaancho, aur sirf poore bane object do.**
