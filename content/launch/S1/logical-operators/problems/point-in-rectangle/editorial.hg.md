## Samasya

**Ek plot jiska bottom-left corner (`x1`, `y1`) aur top-right corner (`x2`, `y2`) hai, aur ek point (`px`, `py`), har number -10^9 se 10^9 tak. `INSIDE`, `BORDER` ya `OUTSIDE` chhapo.**

```text
Input:  0 0 10 6
        4 3
Output: INSIDE
```

Flat map par ek point ke 2 numbers hote hain, isliye "plot ke andar" asal me ek saath 2 range checks hai: ek left aur right ke liye, ek neeche aur upar ke liye. Har range check 2 comparisons ka `&&` hai, aur 2 checks ek aur `&&` se jude hain. Phir, sirf un points ke liye jo pass hue, hum doosra sawaal poochhte hain: kya point 4 sides me se kisi ek par hai? Wo sawaal 4 equalities ka `||` hai. To ye problem saare 3 logical operators use karti hai, aur `else` ke andar `if` ki nesting 3 jawabon ko alag rakhti hai.

## Samasya samjho

**Input.** 2 lines. Line 1 plot `x1 y1 x2 y2` hai, aur line 2 tube well `px py`. Starter ne saare 6 numbers pehle se `int` variables me padh liye hain.

- Kya `x1` hamesha left me hai? **Haan.** Statement `x1 < x2` aur `y1 < y2` ka vaada karta hai. Plot kabhi chapta ya ulta nahi hota.
- Kya corner `BORDER` hai? **Haan.** Corner ek saath 2 sides par hota hai, aur side par ka har point `BORDER` hai.
- Kya numbers bade ya negative ho sakte hain? Haan, size me 10^9 tak. Hum unhe sirf compare karte hain, isliye `int` kaafi hai.

**Output.** Ek shabd: `INSIDE`, `BORDER` ya `OUTSIDE`, capital letters me.

**Process.** Pehle decide karo ki point closed plot me hai, sides samet. Agar nahi hai, to jawab `OUTSIDE` hai. Agar hai, to decide karo ki wo kisi side par baitha hai ya nahi.

> **Note:** Yahan 2 tarah ka "andar" hai. "Closed plot me" sides ko shaamil karta hai aur `<=` use karta hai. "Strictly andar" sides ko bahar rakhta hai aur `<` use karta hai. In 2 ko mila dena is problem ka sabse bada jaal hai.

## Hal tak pahuncho

Chalo (0, 0) se (10, 6) wale plot par kuch tube wells haath se rakhte hain. Ise squared paper par banao.

**Udaharan 1:** `4 3` → `INSIDE`

Kyun ye example? Ye pehla sample hai. 0 ≤ 4 ≤ 10 aur 0 ≤ 3 ≤ 6, isliye point plot me hai. Ye lines `x = 0`, `x = 10`, `y = 0` ya `y = 6` me se kisi par nahi, isliye ye strictly andar hai.

**Udaharan 2:** `10 2` → `BORDER`

Kyun ye example? Ye doosra sample hai. Point plot me hai, aur `px` `x2` ke barabar hai, isliye ye right side par hai. Jo code closed plot ke har point ko andar maanta hai, wo yahan `INSIDE` chhapta hai.

**Udaharan 3:** `5 20` → `OUTSIDE`

Kyun ye example? `px` range me hai, par `py` top se bahut upar hai. 2 ranges me se sirf ek sahi hai. Agar tum ranges ko `||` se jodo, to ye point andar aa jaata hai, jo galat hai.

**Udaharan 4:** `11 6` → `OUTSIDE`

Kyun ye example? `py` `y2` ke barabar hai, isliye point top side ki **line** par hai, par plot se 1 kadam right me. Jo code "kya plot me hai?" se pehle "kya side par hai?" poochhta hai, wo galti se `BORDER` chhapta hai.

**Observations.**

- Closed plot me hone ka matlab hai `in_x && in_y`, jahan `in_x` hai `x1 <= px && px <= x2` aur `in_y` hai `y1 <= py && py <= y2`.
- Bahar hona iska NOT hai. De Morgan ke law se `!(in_x && in_y)` hai `!in_x || !in_y`: kam se kam ek direction me galat.
- Jab point plot me ho, to wo side par tab hai jab 4 lines me se kisi ek se match kare: `px == x1 || px == x2 || py == y1 || py == y2`.
- Wo side test plot test ke **baad** hi safe hai, aur Udaharan 4 bilkul yahi dikhata hai.

### Brute force

Sawaal doosre order me poochho. Pehle "strictly andar?", phir "closed plot me?", aur jo bacha wo bahar. Python me tum ranges ko maths ki tarah bhi likh sakte ho:

```text
IF x1 < px < x2 AND y1 < py < y2:
    PRINT "INSIDE"
ELSE IF x1 <= px <= x2 AND y1 <= py <= y2:
    PRINT "BORDER"
ELSE:
    PRINT "OUTSIDE"
```

Ye accha checker hai, par isme `else if` chahiye, jo agle chapter me aata hai, aur chained `a < x < b` sirf Python me chalta hai. C++ me ye compile hota hai aur kuch aur matlab deta hai, aur Java me compile hi nahi hota.

### Optimal

```text
READ x1, y1, x2, y2, px, py
in_x ← x1 <= px AND px <= x2
in_y ← y1 <= py AND py <= y2
IF NOT (in_x AND in_y):
    ans ← "OUTSIDE"
ELSE:
    IF px == x1 OR px == x2 OR py == y1 OR py == y2:
        ans ← "BORDER"
    ELSE:
        ans ← "INSIDE"
PRINT ans
```

**Ek galat mod: border ko andar gin lena.** Sirf closed plot test karke `INSIDE` ya `OUTSIDE` chhapna lubhaata hai. Tab sample `10 2` `INSIDE` chhapta hai. Statement me 3 jawab hain, isliye code ko 2 sawaal chahiye.

**Ek aur galat mod: 2 ranges ke beech `||`.** Bahar ke liye `!(in_x || in_y)` likhna har us point ko andar aane deta hai jo sirf 1 direction me sahi hai. `5 20` ke liye `in_x` true hai, to point pass ho jaata hai, kisi side par nahi hai, aur `INSIDE` paata hai.

**Teesra galat mod: side test ke andar `&&`.** `(px == x1 || px == x2) && (py == y1 || py == y2)` likhna aisa point maangta hai jo left ya right side par **aur** top ya bottom side par ho. Sirf 4 corners ye pass karte hain. Sample `10 2` side par hai par corner nahi, isliye galti se `INSIDE` paata hai.

> **Note:** Rule ko zor se padho. "Side par" ka matlab hai left side **ya** right side **ya** bottom **ya** top. Vaakya ka har "ya" code me ek `||` banta hai.

## Code likho

Submit se pehle ye check karo:

- Kya har range dono ends par `<=` use karti hai, taaki sides plot me hon?
- Kya `in_x` aur `in_y` `&&` se jude hain?
- Kya side test `else` ke andar hai, plot test ke baad?
- Kya side test saari 4 lines ko `||` se jodta hai?
- Kya 3 shabd capital letters me hain, bilkul sahi spelling me?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, plot `0 0 10 6` aur point `4 3`, par dry-run karte hain.

[[visual:rectangle-dry-run]]

| Step | px | py | in_x | in_y | on_side | ans |
|---|---|---|---|---|---|---|
| read | 4 | 3 | – | – | – | – |
| in-x | 4 | 3 | true | – | – | – |
| in-y | 4 | 3 | true | true | – | – |
| side | 4 | 3 | true | true | false | – |
| pick | 4 | 3 | true | true | false | INSIDE |

Phir `INSIDE` chhapta hai. Doosre sample `10 2` ke liye step "side" par `on_side` true ho jaata hai, kyunki `px == x2`, aur `BORDER` chhapta hai.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 8 comparisons, input kuch bhi ho. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 6 numbers aur 3 chhote `bool` boxes.

**Dilchasp observations.**

- 2 directions ek doosre par asar nahi daalti. Rectangle check bas 2 interval checks hai, ek `x` ke liye aur ek `y` ke liye.
- `!(in_x && in_y)` ka `!` pehle block ko chhota `OUTSIDE` case banne deta hai. Isse lamba case, apne andar wale `if` ke saath, `else` me rehta hai.
- Short-circuit thodi madad karta hai: agar `in_x` false hai, to `&&` ke andar `in_y` dekha hi nahi jaata.

**Aam galtiyan.**

- Side par ke point ke liye `INSIDE` chhapna.
- 2 ranges ko `||` se jodna.
- Side test me `&&` use karna, jisse sirf corners count hote hain.
- Plot se pehle sides test karna, jisse side ki badhi hui line par ka point `BORDER` ban jaata hai.
- C++ ya Java me `x1 <= px <= x2` likhna.

> **Note:** 3 tarah ke jawab ke liye har jawab ka kam se kam 1 point test karo, aur saath me mushkil wale bhi: ek corner, side ka beech, aur side ki badhi hui line par par plot ke bahar ka ek point.

**Related problems.** `intervals-overlap` ek line par 2 stretches ke liye isi tarah ka range sawaal poochhta hai. `shop-open-now` `&&` aur `||` ko aise brackets ke saath milata hai jo jawab badal dete hain.

**Interview follow-up.** Agar 2 corners kisi bhi order me aa sakte, yaani `x1` `x2` se bada bhi ho sakta? Tab pehle `x1` aur `x2` me se chhote ko `left` me aur bade ko `right` me rakho, aur `y` ke liye bhi yahi karo. Uske baad wahi code `left`, `right`, `bottom` aur `top` ke saath chalao.

**Point rectangle me tab hai jab wo dono ranges me ho, `&&` se jude hue, aur border par tab hai jab, uske andar, wo 4 sides me se kisi ek se match kare, `||` se jude hue.**
