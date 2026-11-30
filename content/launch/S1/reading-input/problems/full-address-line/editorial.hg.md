## Samasya

**Pune ka ek chhota courier office har parcel ke liye ek label chhaapta hai. Pata ek line par aata hai, aur usme spaces aur commas hote hain. Poori line padho aur `Deliver to: <line>` chhapo.**

```text
Input:  Flat 4B, Shanti Nagar, Pune 411014
Output: Deliver to: Flat 4B, Shanti Nagar, Pune 411014
```

Starter khaali hai. Aapka ek read **poori** line lena chahiye, sirf pehla word nahi.

## Samasya samjho

**Input.** Ek line, pata.

- Kitni lambi ho sakti hai? 1 se 100 characters.
- Usme kya ho sakta hai? Letters, digits, spaces aur commas.
- Kya wo space se shuru ya khatam ho sakti hai? **Nahi.** Par andar 2 spaces saath-saath khade ho sakte hain, aur unhe rakhna hai.

**Output.** Ek line: `Deliver to: `, phir pata bilkul jaisa diya gaya.

**Process.** Kuch nahi. Line padho, aage label lagao, chhapo.

Format ko ek read me badlo:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| address | a line with spaces, 1 to 100 characters | `getline(cin, address);` | `in.nextLine()` |

> **Note:** Har text value ke liye ek sawaal poochho: **kya isme space ho sakta hai?** Agar nahi, to wo word hai aur word read lagao. Agar haan, to wo line hai aur line read chahiye. Yahan jawab haan hai, kyunki pate me spaces hote hain.

Solution ki shakal ye hai:

```text
READ address     (the whole line, spaces kept)
PRINT "Deliver to: ", address
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Flat 4B, Shanti Nagar, Pune 411014` → `Deliver to: Flat 4B, Shanti Nagar, Pune 411014`

Kyun ye example? Ye pehla sample hai. Isme 5 spaces aur 2 commas hain. Word read pehle space par ruk jaata aur sirf `Flat` rakhta.

**Udaharan 2:** `House 27, Lane 3, Rajarampuri, Kolhapur` → `Deliver to: House 27, Lane 3, Rajarampuri, Kolhapur`

Kyun ye example? Ye doosra sample hai. Isme line ke beech me digits hain. Line read unhe saada text maanta hai; unse number banane ki koshish nahi karta.

**Udaharan 3:** `Kolhapur` → `Deliver to: Kolhapur`

Kyun ye example? Pata ek hi word hai. Yahan word read bhi sahi jawab deta hai, isliye ye test word-read bug nahi pakad sakta. Ye yaad dilata hai ki ek pass hua test kuch khaas saabit nahi karta.

**Udaharan 4:** `Shop 9,  Station Road` (comma ke baad 2 spaces) → `Deliver to: Shop 9,  Station Road`

Kyun ye example? Isme 2 spaces saath-saath hain. Line read unhe rakhta hai. Jo program line ko words me todke phir ek space se jodta hai, wo sirf ek space chhapega, aur wo galat hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Word read space par ruk jaata hai. Line read sirf newline par rukta hai.
- Line read text ko **bilkul** waisa deta hai jaisa wo hai: har space, har comma.
- Line se pehle koi number nahi hai. Isliye C++ me yahan saada `getline(cin, address)` sahi hai; reader line 1 ki shuruaat par hai. Getline trap tabhi aata hai jab pehle number read ho, jaise `number-then-line` me.

### Brute force

Sabse seedha tareeka ek baar me ek character padhta hai. Wo har character rakhta jaata hai jab tak line ke end ki newline na dikhe.

```text
address ← ""
ch ← read 1 character
WHILE ch is not a newline and the input has not ended:
    add ch to address
    ch ← read 1 character
PRINT "Deliver to: " + address
```

Line read andar bilkul yahi karta hai. Ise haath se likhne ke liye loop chahiye, jo aap jaldi seekhoge. Abhi ke liye, bana-banaya line read yahi kaam code ki ek line me kar deta hai.

### Optimal

Apni language ka line read use karo:

```text
address ← read line      (getline in C++, nextLine in Java)
PRINT "Deliver to: ", address
```

**Ek galat mod: word read.** Sabse aam galti hai `cin >> address;`. Ye `Flat` padhta hai aur space par ruk jaata hai. Program `Deliver to: Flat` chhaapta hai, aur judge kehta hai Wrong Answer. Java me yahi galti `in.next()` hai. **Sabak: word read aapko kabhi space nahi de sakta.**

**Ek aur galat mod: words ko wapas jodna.** JavaScript me learner `split(/\s+/)` se words padhta hai aur `join(" ")` se jodta hai. Samples par ye ekdum sahi lagta hai. Par `Shop 9,  Station Road` par 2 spaces 1 ban jaate hain. Line ab "bilkul jaisi di gayi" nahi rehti, aur judge kehta hai Wrong Answer. Iski jagah input ko `"\n"` par todo aur pehli line lo.

> **Note:** C me `fgets` line padhta hai par uske end ki newline rakh leta hai. Agar waise hi chhaap do, to ek extra khaali line aa sakti hai. Pehle newline kaato; C tab ye `strcspn` se karta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya mera read **line** read hai: C++ me `getline`, Java me `in.nextLine()`, Python me `readline`?
- Kya maine line bilkul waisi rakhi, bina trim kiye ya words jode?
- Kya label bilkul `Deliver to: ` hai, capital D, colon aur ek space ke saath?
- C me, kya maine wo newline hataayi jo `fgets` rakhta hai?
- Kya maine aur kuch nahi chhapa?

[[code-tabs]]

> **Note:** Python me `sys.stdin.readline()` line ko uski newline ke **saath** deta hai. `rstrip("\n")` sirf wo newline hatata hai aur line ke andar ka har space rakhta hai.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:address-dry-run]]

| Step | address | label | printed |
|---|---|---|---|
| read-line | `Flat 4B, Shanti Nagar, Pune 411014` | – | – |
| build | `Flat 4B, Shanti Nagar, Pune 411014` | `Deliver to: Flat 4B, Shanti Nagar, Pune 411014` | – |
| print | wahi | wahi | `Deliver to: Flat 4B, Shanti Nagar, Pune 411014` |

Ab yahi table word read ke saath banao. Pehli row sirf `Flat` dikhayegi. Uske baad sab kuch wahi chhoti value aage le jaayega. Ek baar phir, reading bug pehli row me dikhta hai.

**Time complexity (samay) kya hai?** O(L), jahan L line ki lambai hai (zyada se zyada 100). Read aur print dono har character ko ek baar chhoote hain.

**Space complexity kya hai?** Line rakhne ke liye O(L).

**Dilchasp observations.**

- Jis test ka pata ek word ho, wo word read aur line read me fark nahi bata sakta. Spaces wale tests bata sakte hain.
- Words se line dobara banana line padhne jaisa nahi hai: spacing badal sakti hai.
- Line ke andar ke digits text hi rehte hain. Line read unhe kabhi number nahi banata.

**Aam galtiyan.**

- Pata `cin >>` ya `in.next()` se padhna.
- Words me todke phir jodna.
- C me `fgets` ki newline hatana bhool jaana.
- `Deliver to:` ko colon ke baad bina space ke likhna.

**Related problems.** Agar `name-and-age-line` chhoot gaya ho to wapas jaao; wahan word read sahi tha. Aage `number-then-line` pehle ek number aur **phir** ek line padhta hai, jahan getline trap intezaar kar raha hai.

**Interview follow-up.** Agar har pata 10^5 characters tak ho sakta? Code wahi rahega; C++, Java ya Python me line read ki koi chhoti seema nahi hai. Sirf C ko bada `char` array chahiye.

> **Note:** Agar statement me kisi value ke liye "may contain spaces" likha ho, to wahi aapka signal hai: line read use karo.

**Jab value me spaces ho sakte hain, use line read se padho aur bilkul jaisa diya gaya waisa rakho.**
