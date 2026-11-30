## Samasya

**Ek English letter `c`. `char` par `switch` use karke `R` ke liye `STOP`, `Y` ke liye `WAIT` aur `G` ke liye `GO` chhapo. Koi bhi aur letter, chhote letters bhi, `INVALID` chhapta hai.**

```text
Input:  Y
Output: WAIT
```

Ye number ki jagah ek character par `switch` hai. Shakal wahi hai jo numbers ke saath thi: ek value, kuch exact options, har ek ke baad `break`, aur baaki ke liye `default`. Naya idea ye hai ki `char` case-sensitive hota hai. Computer ke liye `'g'` aur `'G'` 2 alag characters hain, utne hi alag jitne `'g'` aur `'Q'`.

## Samasya samjho

**Input.** Ek letter `c`. Starter ne use pehle se `char` me padh liya hai (Python aur JavaScript me length 1 ki string).

- Kaunse letters signals hain? **Sirf 3**: capital `R`, capital `Y` aur capital `G`.
- `r`, `y` ya `g` ka kya? Wo signals **nahi** hain. Statement ye saaf kehta hai, isliye wo `INVALID` chhapte hain.
- Kya `c` digit ya symbol ho sakta hai? **Nahi.** Ye hamesha `A` se `Z` ya `a` se `z` tak ka letter hai.

**Output.** Capital letters me ek shabd: `STOP`, `WAIT`, `GO` ya `INVALID`. Bilkul 1 line.

**Process.** `c` wale case par koodo, uska shabd chhapo, aur ruk jao.

> **Note:** C, C++ aur Java me ek akela character single quotes me likha jaata hai, jaise `'R'`. Double quotes, jaise `"R"`, string banate hain. `char` par `case` label ko single quotes chahiye. JavaScript me letter ek string hai, isliye uske cases `"R"` use karte hain.

## Hal tak pahuncho

Chalo board ko kuch letters bhejte hue dekhte hain.

**Udaharan 1:** `Y` → `WAIT`

Kyun ye example? Ye pehla sample hai, aur `Y` 3 cases ke beech me baitha hai. Switch `case 'Y':` par koodta hai aur `WAIT` deta hai. Agar us case me `break` nahi hai, to program aage `case 'G':` me chala jaata hai aur `GO` bhi chhapta hai.

**Udaharan 2:** `g` → `INVALID`

Kyun ye example? Ye doosra sample hai. Chhota `g` green jaisa dikhta hai, par ye `char` `'G'` nahi hai. Koi case match nahi karta, isliye `default` `INVALID` chhapta hai. Jo code "meharbani" me `case 'g':` jod deta hai, wo ise galat karta hai.

**Udaharan 3:** `R` → `STOP`

Kyun ye example? Ye pehla case hai. Ye sabse seedha raasta check karta hai: koodo, shabd set karo, `break`.

**Udaharan 4:** `X` → `INVALID`

Kyun ye example? Ye ek capital letter hai jo signal nahi hai. Ye `default` test karta hai. `default` ke bina kuch nahi chhapta aur output khaali rehta hai.

**Observations.**

- Bilkul 3 signal letters hain. Baaki saare 49 letters `INVALID` hain.
- Har case ek shabd deta hai aur phir `break` se rukta hai.
- Chhote letters ko koi khaas code nahi chahiye. Kyunki `char` case-sensitive hai, `'g'` bas `'G'` se match nahi karta aur apne aap `default` me gir jaata hai.
- `switch` yahan achha baithta hai, kyunki hum ek value ko exact options se compare karte hain. Yahan koi range nahi hai, jaise "`A` se `F` tak".

### Brute force

Har signal letter se uske shabd tak ek chhoti table rakho, aur letter ko usme dhoondo:

```text
table ← { R: STOP, Y: WAIT, G: GO }
READ c
IF c is a key of table: PRINT table[c]
ELSE: PRINT "INVALID"
```

Isme dictionary lagti hai, jo course me baad me aati hai. Ye accha checker hai, kyunki ye switch se alag tarah kaam karta hai, aur chhote letters ke saath waisa hi bartaav karta hai: wo bas keys nahi hain.

### Optimal

```text
READ c
SWITCH c:
    CASE 'R': ans ← "STOP";  BREAK
    CASE 'Y': ans ← "WAIT";  BREAK
    CASE 'G': ans ← "GO";    BREAK
    DEFAULT:  ans ← "INVALID"
PRINT ans
```

Python me classic `switch` nahi hai, isliye Python code `if c == "R"`, `elif c == "Y"`, `elif c == "G"` aur ek aakhri `else` use karta hai.

**Ek galat mod: `Y` ke baad `break` nahi.** Ye tukda dekho:

```text
CASE 'Y': PRINT "WAIT"
CASE 'G': PRINT "GO";    BREAK
```

`Y` ke liye switch `CASE 'Y'` par koodta hai, `WAIT` chhapta hai, aur phir seedha agli line me chala jaata hai, jo `GO` chhapti hai. `case` label sirf koodne ki ek jagah hai. Ek baar program andar aa gaya, to wo `break` ya end tak chalta rehta hai. Jo signal ek saath "ruko, chalo" kahe, wo khatarnak signal hai.

**Ek aur galat mod: chhote letters par meharbani.** `case 'g': case 'G':` likhne se `g` `GO` chhapta hai. Ye madadgaar lagta hai, par statement kehta hai ki chhote letters `INVALID` hain. Asli board par chhota letter wire me kharabi ka matlab ho sakta hai, aur safe jawab hai ye batana.

**Teesra galat mod: chhota ternary.** `c == 'R' ? "STOP" : c == 'Y' ? "WAIT" : "GO"` saaf dikhta hai. Par isme sirf 3 jagah hain, aur aakhri wali, `GO`, har doosre letter ko pakad leti hai. `INVALID` ke liye jagah nahi bachti. Ternary me koi `default` nahi hota; chautha choice tumhe khud jodna padta hai, aur tab line padhne ke liye bahut lambi ho jaati hai.

> **Note:** Switch khatam karne se pehle hamesha poochho "baaki har input ka kya?" Uska jawab `default` me jaata hai. Yahan wo `INVALID` hai; agar tum use bhool gaye, to galat letters kuch nahi chhapte.

## Code likho

Submit se pehle ye check karo:

- Kya cases single quotes me capital letters use karte hain: `'R'`, `'Y'`, `'G'`?
- Kya har case `break` se khatam hota hai?
- Kya ek `default:` hai jo `INVALID` deta hai?
- Kya tumne chhote letters ke cases chhod diye?
- Kya tum capital letters me bilkul 1 shabd chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `Y`, par dry-run karte hain.

[[visual:signal-dry-run]]

| Step | c | ans | kya hota hai |
|---|---|---|---|
| read | Y | – | letter padha gaya |
| jump | Y | – | switch `case 'Y':` dhoondta hai |
| pick | Y | WAIT | `break` switch khatam karta hai |
| print | Y | WAIT | `WAIT` chhapta hai |

Ab dimaag me `g` chalao. Switch `'g'` dhoondta hai, aisa koi case nahi milta, aur `default` par jaata hai. `ans` `INVALID` ban jaata hai.

**Time complexity (samay) kya hai?** O(1): ek jump aur ek print. Brute force ka table lookup bhi O(1) hai.

**Space complexity kya hai?** O(1): 1 `char` aur 1 chhoti string.

**Dilchasp observations.**

- Computer ke andar `char` ek chhota number hai. ASCII me `'G'` 71 hai aur `'g'` 103. Isiliye `char` par switch bilkul `int` par switch ki tarah chalta hai, aur isiliye `'g'` aur `'G'` kabhi match nahi karte.
- Agar club baad me chahe ki chhote letters bhi chalein, to saaf tareeka hai labels ko jaan-boojh kar ek saath rakhna: `case 'g': case 'G':`. Jaan-boojh kar kiya fall-through theek hai; yahan statement ise mana karta hai.
- Java `String` par bhi switch kar sakta hai, jaise `"GREEN"`. C++ nahi kar sakta; wahan tum strings ko else-if ladder se compare karoge.

**Aam galtiyan.**

- Kisi case ke baad `break` bhool jaana, jisse 2 shabd chhapte hain.
- Chhote letters ke cases jodna jinhe statement `INVALID` kehta hai.
- `default` chhod dena, jisse doosre letters kuch nahi chhapte.
- C ya C++ me double quotes ke saath `case "R":` likhna, jo `char` ke liye compile nahi hota.
- Aisa nested ternary use karna jisme `INVALID` ke liye jagah nahi.

> **Note:** Letters par switch ke liye har case test karo, wahi letters chhote roop me, aur 1 aisa letter jo case hai hi nahi. Yahan wo hain `R`, `Y`, `G`, `r`, `y`, `g` aur `X` jaisa kuch.

**Related problems.** `day-name-switch` `int` par wahi switch wala idea hai, 7 cases aur ek `default` ke saath. `sign-of-number-ladder` bhi kuch me se 1 shabd chunta hai, par wo `>` aur `<` se compare karta hai, isliye use switch ki jagah ladder chahiye.

**Interview follow-up.** Agar board poora shabd bheje, jaise `RED`, `YELLOW` ya `GREEN`, to? Java me `String` par `switch` seedha chalta hai. C++ me tum `std::string` par `==` ke saath else-if ladder use karoge. Dono tarah, anjaan shabdon ke liye ek `default` rakho.

**`char` par switch me har case single quotes me likho, use `break` se khatam karo, yaad rakho ki chhote aur capital letters alag hain, aur baaki sab `default` ko sambhalne do.**
