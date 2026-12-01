## Samasya

**Konkan Valley Passenger me 4 coach hain, engine se a, b, c aur d numbered. Aakhri station par engine doosre end par chala jaata hai aur train wapas jaati hai. 2 swap se order ulta karo, a ke saath d aur b ke saath c, ek `temp` use karke, aur naya order ek line me chhapo.**

```text
Input:   12 7 30 5
Output:  5 30 7 12
```

Jo coach aakhri tha, 5, ab engine ke peeche pehla hai. Poori line ulti padhi jaati hai.

## Samasya samjho

Ab tak ke swap sawaalon me 2 box ne jagah badli. Yahan 4 box hain, aur hume poori line ulti chahiye. Sawaal ye hai: kya hum ye usi chhote tool se kar sakte hain, temp wale swap se?

> **Note:** Ulta karne ka matlab: pehla aakhri ban jaata hai, doosra end se doosra, aur aise hi. 4 cheezon ke liye ye bilkul 2 jode hain jo jagah badalte hain.

**Input.** Ek line me 4 whole numbers, engine se order me coach numbers. Starter ne inhe `a`, `b`, `c` aur `d` me padh liya hai.

- Range kya hai? **1 se 99.** Chhote whole numbers, to `int` theek hai.
- Kya 2 coach ka number same ho sakta hai? **Haan.** Numbers alag hone zaroori nahi. Testing ke liye ye zaroori baat hai, jaisa aage dekhenge.

**Output.** Ek line jisme engine se naye order me 4 numbers hon, beech me single spaces.

**Process.** Box me rakhi 4 values ulti karo, phir `a b c d` chhapo.

```text
READ a, b, c, d           (already done by the starter)
REVERSE the 4 boxes
PRINT a, b, c, d
```

Reverse wala kadam likhne se pehle dekhte hain ki kis box ko kaunsi value milni hai.

## Hal tak pahuncho

Positions likho aur har coach ko follow karo.

| Engine se position | Pehle | Baad me |
|---|---|---|
| 1 (`a`) | 12 | 5 |
| 2 (`b`) | 7 | 30 |
| 3 (`c`) | 30 | 7 |
| 4 (`d`) | 5 | 12 |

Position 1 aur 4 ki values ne jagah badli. Position 2 aur 3 ki values ne jagah badli. To reverse 2 swap hai, aur 2 swap same box ko nahi chhoote.

**Udaharan 1:** `12 7 30 5` → `5 30 7 12`

Kyun ye example? Ye sample hai. Saare 4 numbers alag hain, isliye swaps ki har galti dikh jaati hai.

**Udaharan 2:** `5 7 7 5` → `5 7 7 5`

Kyun ye example? Ye ulta karne par bhi same hai. Koi bhi program, galat wala bhi, yahan sahi jawab chhapta hai. Akela aisa test kuch saabit nahi karta.

**Udaharan 3:** `8 3 3 9` → `9 3 3 8`

Kyun ye example? Beech ke coach barabar hain. Jo program beech wala swap bhool jaaye, wo bhi ise pass kar leta hai. Sirf alag beech wale coaches ka test us bug ko pakad sakta hai.

**Udaharan 4:** `11 22 33 44` → `44 33 22 11`

Kyun ye example? Saaf order me 4 alag numbers, to dekhna aasaan hai ki output sach me ulta hai ya nahi. Hidden anti test bilkul yahi use karta hai.

**Observations.**

- 4 values ulti karna 2 swap hai: bahar wala joda aur andar wala joda.
- 2 swap ek doosre se azaad hain. Doosra pehle karte to bhi result same aata.
- Ek `temp` kaafi hai. Pehle swap ke baad `temp` phir khaali hai, to doosra swap use dobara use kar sakta hai.

### Brute force

Sabse seedha tareeka hai nayi train jagah-jagah likhna. 4 nayi khaali jagah banao. Jagah 1 ko purani jagah 4 milti hai, jagah 2 ko purani jagah 3, jagah 3 ko purani jagah 2, jagah 4 ko purani jagah 1. Phir nayi jagah chhapo.

```text
new[1] ← old[4]
new[2] ← old[3]
new[3] ← old[2]
new[4] ← old[1]
PRINT new[1], new[2], new[3], new[4]
```

Ye sahi hai. Kuch nahi khota, kyunki purani values kabhi overwrite nahi hoti. Par 4 values ke liye 4 naye box chahiye, aur ye `a`, `b`, `c` aur `d` ko bilkul nahi badalta. Jab baad ka koi kadam ulti values unhi variables me maange, to ye tareeka kaam nahi aata.

### Optimal

Reverse wahin karo, 2 swap aur ek `temp` se:

```text
temp ← a
a ← d
d ← temp          (swap 1: the ends)
temp ← b
b ← c
c ← temp          (swap 2: the middle)
PRINT a, b, c, d
```

Har swap wahi 3 line ka pattern hai jo tum jaante ho. Naya idea bas ye chunna hai ki kaunse jode swap karne hain.

**Ek galat raasta.** Bahut se beginners dekhte hain ki pehle aur aakhri coach ne jagah badli aur wahin ruk jaate hain. Wo sirf `a` ko `d` se swap karte hain. Sample par ye `5 7 30 12` chhapta hai. Ends sahi hain, par beech abhi bhi purane order me hai. **Seekh: output ki har position check karo, sirf pehli aur aakhri nahi.**

**Ek aur galat raasta.** Kuch learners swaps chhod kar mile-jule order me chhaap dete hain, jaise `d b c a`. Ye wahi galti doosri shakal me hai: sirf ends hilte hain. Aur teesri galti hai bina `temp` ke swap: `a = d` ke baad `d = a`. Pehli line ke baad purana `a` chala gaya, to `d` ko apni hi value wapas milti hai. Sample `5 30 30 5` chhapega.

> **Note:** Tum bina swap seedha `d c b a` chhaap kar bhi sahi output pa sakte ho. Judge maan lega. Par swap wala version variables ko khud badalta hai, aur yahi skill tab chahiye jab ulti values dobara use hon.

## Code likho

Submit se pehle ye check karo:

- Kya maine dono swap kiye, ends **aur** beech?
- Har swap me, kya pehla box overwrite hone se **pehle** `temp` set hua?
- Kya numbers ke beech bilkul ek space hai, aur koi extra text nahi?
- Kya maine swaps ke baad `a b c d` chhapa, purani values nahi?

[[code-tabs]]

> **Note:** Swap me pehli aur aakhri line `temp` use karti hai, aur beech wali line ek box se doosre me copy karti hai. Agar tumhare swap ki beech wali line me `temp` hai, to order galat hai.

## Jaancho aur seekho

Chalo sample `12 7 30 5` par code ka dry run karte hain.

[[visual:coach-reverse-dry-run]]

| Kadam | a | b | c | d | temp |
|---|---|---|---|---|---|
| read | 12 | 7 | 30 | 5 | – |
| swap 1 ke baad | 5 | 7 | 30 | 12 | 12 |
| swap 2 ke baad | 5 | 30 | 7 | 12 | 7 |

Swap 1 ke baad sirf `a` aur `d` badle hain. Swap 2 ke baad `b` aur `c` bhi badal gaye, aur `temp` me ab 7 hai, purana `b`. Chhapne par `5 30 7 12` aata hai.

**Time complexity (samay) kya hai?** O(1). Hamesha 4 coach hote hain, to kaam hamesha 6 assignments aur ek print hai. Ye kisi cheez ke saath nahi badhta.

**Space complexity kya hai?** O(1): coaches ke liye 4 box aur 1 `temp`.

**Dilchasp observations.**

- Ek line ulti karne me values ke aadhe swap lagte hain. 4 values me 2; 6 values me 3 hote. Baad me loops ke saath tum lambi lines bhi isi tarah ulti karoge.
- 2 baar ulta karo to asli order wapas aa jaata hai.
- Dohraaye numbers wale tests bugs chhupa sakte hain. Achhe tests me saari values alag hoti hain.

**Aam galtiyan.**

- Sirf 2 end coach swap karna, jisse `d b c a` aata hai.
- Bina `temp` ke swap, jisse ek value kho jaati hai.
- Pehla box overwrite hone ke baad `temp` set karna.
- Numbers ke beech space ki jagah comma chhapna.

**Related sawaal.** 3 types ke saath exact fixed-text output ke liye `stall-menu-card` try karo, phir `cycle-four-boxes`, jahan 4 values ulti hone ki jagah ek-ek jagah khiskti hain.

**Interview follow-up.** 5 coach kaise ulte karoge? 1 ko 5 se aur 2 ko 4 se swap karo. Beech wala coach, number 3, wahin rehta hai, kyunki wo khud apna aaina hai. To odd ginti me ek value kabhi nahi hilti.

**Reverse = aaine wale jode swap karo: pehle bahar wala joda, phir andar wala, ek temp kaafi hai.**
