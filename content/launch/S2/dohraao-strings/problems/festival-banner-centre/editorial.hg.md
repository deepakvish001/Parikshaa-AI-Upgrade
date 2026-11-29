## Samasya

**Ek board `w` columns chauda hai. Text ki har line ko board ke beech me print karo, khaali columns `*` se bharke. Jab stars ki ginti odd ho, to extra star right par jaata hai.**

```text
Input          Output
11 3           DIWALI MELA
DIWALI MELA    **WELCOME**
WELCOME        *SALE 50%**
SALE 50%
```

`DIWALI MELA` pehle se 11 columns bharti hai, isliye use koi star nahi milta. `WELCOME` me 7 characters hain aur use 4 stars chahiye: 2 aur 2. `SALE 50%` me 8 characters hain aur use 3 stars chahiye: 1 left par aur 2 right par.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Spaces aur odd star wale niyam dhyaan se padho: wahi padhne ka tareeka aur ek division tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume ek **width** `w` aur text ki `t` **lines** milti hain.
- Har line **poori line** ki tarah padhi jaati hai. Uske andar ka space ek asli character hai, aur length me ginta hai.
- Stars ki ginti `pad = w − length` hai. Ye **do taraf baanti** jaati hai.
- Jab `pad` **odd** ho, to **right** side ko extra star milta hai.
- Har output line theek `w` characters lambi hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read w and t, then eat the rest of that first line
    // for each of the t lines:
    //     read the whole line with getline
    //     pad = w - length; left = pad / 2; right = pad - left
    //     print left stars, the line, right stars
    return 0;
}
```

### Input ke baare me sawaal

- Kya line ke andar spaces ho sakte hain? **Haan**. Isliye `cin >> s` ya Java `next()` galat auzaar hai: wo pehle space par ruk jaata hai.
- Kya line space se shuru ya khatam ho sakti hai? **Nahi**. Ye zaroori hai, kyunki kuch judges lines ko trim kar dete hain.
- Kya line `w` se lambi ho sakti hai? **Nahi**. To `pad` kabhi negative nahi hota.
- Kya line theek `w` lambi ho sakti hai? **Haan**. Tab `pad = 0` aur koi star nahi.

### Output ke baare me sawaal

- Har input line ke liye ek banner line, usi kram me.
- Har banner theek `w` characters ka, end me koi extra space nahi.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 11    WELCOME     ->  **WELCOME**
```

**Kyun ye example?** Ye seedha case hai: `pad = 4` even hai, to dono taraf `2` milte hain.

```text
w = 11    SALE 50%    ->  *SALE 50%**
```

**Kyun ye example?** `pad = 3` odd hai. Ye extra star wala niyam jaanchta hai, aur line ke andar ka space ek character ki tarah ginta hai.

```text
w = 11    DIWALI MELA ->  DIWALI MELA
```

**Kyun ye example?** Line poora board bhar deti hai. `pad = 0`, to code ko dono taraf zero stars print karne hain, bina toote.

Kuch observations:

- Dono taraf ke stars hamesha jod kar `pad` bante hain. To left side pata ho, to right side `pad − left` hai.
- Integer division neeche round karta hai. `3 / 2` hota hai `1`. To `left = pad / 2` **chhota** aadha hai, aur `right = pad − left` **bada** aadha. Yahi to hai "extra star right par jaata hai".
- Har line ka kaam ek subtraction, ek division, aur `w` characters ki ek line banana hai.

### Brute force

Sabse seedha idea hai stars ek-ek karke jodna. Ek right par, phir ek left par, phir ek right par, jab tak line `w` lambi na ho jaaye. Kyunki shuruaat right se hai, odd star right par hi aata hai.

```python
side = "right"
while len(banner) < w:
    if side == "right":
        banner = banner + "*"
        side = "left"
    else:
        banner = "*" + banner
        side = "right"
```

Ye sahi hai, aur `w ≤ 200` ke saath kaafi tez bhi. Par ye har star ke liye string dobara banata hai, aur odd star ka niyam `if` ke kram me chhupa hai. Agar koi galti se left se shuru kare, to jawab chupchaap badal jaata hai.

### Optimal

Stars ek baar gin lo. Chalo pehle sample par haath se chalate hain, line 0 se shuru karke:

- Line 0 hai `DIWALI MELA`, length `11`. `pad = 11 − 11 = 0`, `left = 0`, `right = 0`. Line waisi hi print karo.
- Line 1 hai `WELCOME`, length `7`. `pad = 4`, `left = 4 / 2 = 2`, `right = 4 − 2 = 2`. Print `**WELCOME**`.
- Line 2 hai `SALE 50%`, length `8`. `pad = 3`, `left = 3 / 2 = 1`, `right = 3 − 1 = 2`. Print `*SALE 50%**`.

Teeno expected output se milte hain. Ek chhota function niyam ko ek jagah rakhta hai:

```python
def centre_line(line, w):
    pad = w - len(line)
    left = pad // 2
    right = pad - left
    return "*" * left + line + "*" * right
```

> **Note:** `cin >> w >> t` ke baad pehli line ka end abhi bhi input me baaki hai. Pehla `getline` wahi khaali hissa padh lega. Loop se pehle use ek baar kha lo. Yahan Java ki `In` class me poori lines ke liye `nextLine()` hai, aur wo numbers ke baad wali agli line se shuru karta hai.

Ek galat raasta dekhne laayak hai: aksar pehli koshish hoti hai `left = (pad + 1) / 2`, "left ke saath insaaf ke liye". Ye `WELCOME` paas kar deta hai, kyunki `4` even hai. `SALE 50%` par ye `**SALE 50%*` print karta hai. **Seekh: jab statement odd case ka niyam de, to formula par bharosa karne se pehle ek odd case haath se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har text line `getline` (C++) ya `nextLine()` (Java) se padhte hain, word-dar-word nahi? Haan.
- Kya loop se pehle pehli line ka bacha hissa khaate hain? Haan.
- Kya `left` neeche round kiya aadha hai aur `right = pad − left`? Haan.
- Kya output ek string ya `StringBuilder` me jama karke ek baar print karte hain? Haan, `'\n'` ke saath, `endl` nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko line-dar-line dekhte hain: length, har taraf ke stars aur banner.

[[visual:festival-banner-centre-dry-run]]

### Time complexity kya hai?

Har banner me `w` characters hain, to use banana `O(w)` hai. `t` lines ke liye Time complexity `O(t · w)` hai, jo output ka size bhi hai. Output ek baar print karne se kam kaam ho hi nahi sakta.

### Space complexity kya hai?

Ek banner ke liye `O(w)`, aur poora output print se pehle ek string me rakhein to `O(t · w)`.

### Dilchasp observations

- "Left ke liye neeche round karo, baaki right ko" ek division aur ek subtraction hai. Odd ya even ke liye koi `if` nahi.
- Line ke andar ka space baaki characters jaisa hi ek character hai. Words me padhne se wo kho jaata.
- Board jitni lambi line koi alag case nahi: `pad = 0` dono taraf khaali kar deta hai.

### Aam galtiyan

- `(pad + 1) / 2` se extra star left par daalna.
- Saare stars ek hi taraf daalna, jisse text kinare par chala jaata hai.
- Lines ko `cin >> s` ya `next()` se padhna, jisse `SALE 50%` do lines ban jaati hai.
- Pehli line ka end khaana bhoolna, jisse pehla banner khaali line se banta hai.

### Edge cases jo hamare tests jaanchte hain

Width `1` ka board, `200` ke board par ek character ki line, theek `w` lambi lines, odd aur even pad paas-paas, line ke andar lagaatar do spaces, dono siron par punctuation, aur sabse chaude board ki `4000` lines.

### Interview follow-ups

- "Agar extra star left par jaana hota?" Role badal do: `right = pad / 2`, `left = pad − right`.
- "Agar line `w` se lambi ho sakti?" Pehle poochho: kaat do, ya agli line par le jao? Har choice ek alag program hai.

**Reflection nayi seekh ko purane idea se jodta hai: beech me rakhna bas pehle chapter ka integer division hai, string ki length par lagaya hua.**
