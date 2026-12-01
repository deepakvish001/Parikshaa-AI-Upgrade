## Samasya

**Har check me hume stock records "id qty" milte hain. Har item ke records jodne hain, aur wo items print karne hain jinka total `r` se kam hai, id ke badhte kram me, ya koi na ho to `OK`. Har check zero se shuru hoti hai.**

```text
Input          Output
2              7 12
5 50           3 5 12
7 30
3 80
7 15
12 20
3 5
3 100
3 40
12 70
5 90
```

Pehli check me item 7 ke `30 + 15 = 45` dabbe hain, item 3 ke `85` aur item 12 ke `20`. Total 45 aur 20, dono 50 se kam hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **checks** milti hain. Har check **alag** hai: apne records, apna `r`.
- Ek record me ek **item number** aur ek **quantity** hai. Ek hi item **kai baar** aa sakta hai, aur uske records **jodne** hain.
- Wo items print karne hain jinka total `r` se **kam** hai. `r` ke barabar kam nahi hai.
- Sirf check me **aaye hue** items gine jaate hain. Jis item ka koi record nahi, wo print nahi hota.
- Ids **badhte kram me** nikalte hain, records chahe kisi bhi kram me aaye hon.

Is baar poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each check: read n and r, read n records
    //     add every record to its item
    //     print the low items in increasing order, or OK
    //     make the boxes clean for the next check
    return 0;
}
```

### Input ke baare me sawaal

- Kitne alag items ho sakte hain? **Zyada se zyada 1000**: ids 1 se 1000 tak hain.
- Kya ek check ke andar id dohra sakti hai? **Haan**. Isiliye hum jodte hain.
- Kya check khaali ho sakti hai? **Nahi**. `n` kam se kam 1 hai.
- Kya input id ke kram me hai? **Nahi**.

### Numbers ke baare me sawaal

- Total kitna bada ho sakta hai? Zyada se zyada `2·10^5 · 1000 = 2·10^8`, jo 32-bit `int` me aa jaata hai.
- Aur `r`? **10^9 tak**. `int` ke liye ye bhi theek hai, par ise `long long` me padhne ka koi kharcha nahi.

### Output ke baare me sawaal

- Har check ki ek line. Ids single spaces ke saath, ya shabd `OK`.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
r = 50: (7 30) (3 80) (7 15) (12 20) (3 5)   ->  7 12
```

**Kyun ye example?** Do items dohraate hain, aur ek item (3) apne pehle record par kam hai par doosre ke baad nahi. Faisla karne se pehle jodna poora karna zaroori hai.

```text
check 1, r = 5: (9 4)      ->  9
check 2, r = 5: (9 4)      ->  9
```

**Kyun ye example?** Ek hi check do baar. Agar totals saaf na kiye, to doosri check me item 9 ke 8 dabbe ho jaate hain aur hum `OK` print kar dete hain. Ye galat hai.

```text
r = 2: (500 1)             ->  500
```

**Kyun ye example?** Items 1 se 499 kabhi nahi aate. Unka total 0 hai, jo 2 se kam hai, par unhe print nahi karna.

Kuch observations:

- Ids **chhoti** hain: 1 se 1000. Jis chhote value ko ginna ya jodna ho, wo **count array** ki taraf ishaara hai: har value ka ek box.
- Jawab **id ke kram me** chahiye. Agar boxes par 1 se 1000 tak chalein, to kram muft me milta hai. Sorting ki zaroorat nahi.
- Total 0 ka matlab "koi dabba nahi" bhi ho sakta hai aur "kabhi gina hi nahi" bhi. Dono ko alag karne ke liye ek doosra nishaan chahiye, `seen[id]`.

### Brute force

1 se 1000 tak har id ke liye check ke saare records dobara padho aur milte hue jodo:

```python
for item_id in range(1, 1001):
    found = False
    s = 0
    for rid, q in recs:
        if rid == item_id:
            found = True
            s += q
    if found and s < r:
        low.append(str(item_id))
```

Ye sahi hai, par ye har record ko 1000 baar padhta hai. `2·10^5` records par ye `2·10^8` kadam hain. Python me bahut dheema.

### Optimal

Har id ka ek box. Har record par hum `total[id] += qty` aur `seen[id] = true` karte hain. Phir `id = 1 .. 1000` par ek baar chalte hain: agar `seen[id]` hai aur `total[id] < r`, to id kam hai. Usi walk me dono boxes wapas zero kar dete hain, taaki agli check saaf shuru ho.

Chalo pehle sample par haath se chalate hain, record 0 se shuru karke:

- Record 0: `total[7] = 30`.
- Record 1: `total[3] = 80`.
- Record 2: `total[7] = 30 + 15 = 45`.
- Record 3: `total[12] = 20`.
- Record 4: `total[3] = 80 + 5 = 85`.
- Ids par chalo: 3 ka `85` hai, 50 se kam nahi. 7 ka `45` hai, kam. 12 ka `20` hai, kam. Line `7 12` hai, aur boxes 3, 7 aur 12 wapas 0 ho jaate hain.

Doosri check ko saaf boxes milte hain: items 3, 5 aur 12 ke liye 40, 90 aur 70, teeno 100 se kam, isliye line `3 5 12` hai.

Ek galat mod jo dekhne layak hai: hum arrays ko `main` ke bahar rakhte hain taaki wo zero se shuru hon, aur bhool jaate hain ki **doosri** check bhi unhi ko use karti hai. Sample par doosri check ko tab item 3 ke `85 + 40 = 125` dikhte hain aur item 7 ke `45`, jabki item 7 wahan aaya hi nahi. Ye `5 7 12` print karta hai. **Seekh: jo cheez test cases ke beech dobara use hoti hai, use reset karna zaroori hai, aur sirf use hue boxes reset karne se ye tez rehta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya arrays ka size 1001 hai, taaki box 1000 maujood ho? Haan.
- Kya hum `+=` se jodte hain, `=` se nahi? Haan.
- Kya hum sirf wahi ids print karte hain jinka `seen[id]` true hai? Haan.
- Kya test `total[id] < r` hai, strict? Haan.
- Kya har use hua box agli check se pehle reset hota hai? Haan, usi walk me.
- Kya line khaali ho to hum `OK` print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har record apna box bharta hai, aur har check saaf boxes ke saath khatam hoti hai.

[[visual:warehouse-restock-dry-run]]

### Time complexity kya hai?

Har record ek jod hai, aur har check 1000 boxes par ek baar chalti hai, isliye Time complexity har check ki `O(n + 1000)` hai. Zyada se zyada 1000 checks ke saath ye walks kul milakar zyada se zyada `10^6` kadam lete hain.

### Space complexity kya hai?

Do arrays ke liye `O(1000)`, aur ek check ke records.

### Dilchasp observations

- Chhoti ids "har item ka jod" ko har record par ek array access bana deti hain.
- Boxes par kram se chalne se sorted output muft me milta hai.
- Print wali walk ke andar reset karne se hum use kabhi bhoolte nahi aur alag se saaf karne ka kharcha bhi nahi lagta.

### Aam galtiyan

- Checks ke beech reset nahi.
- Kabhi na aaye ids print karna, kyunki unka total 0 bhi `r` se kam hai.
- `<` ki jagah `<=` likhna.

### Hamare tests kin edge cases ko jaanchte hain

`r` ke barabar ek akela record, wahi check dobara, sirf pehli check me aane wali id, ghatte kram me di gayi ids, theek `r` ke barabar totals, aisi checks jahan sab `OK` hai, aur aisi checks jahan har item kam hai.

### Interview follow-ups

- "Ids `10^9` tak jaati hain." Tab count array bahut bada hai; uske liye map chahiye, jo aage ke stage me aata hai.
- "Kam items ko unke total ke saath print karo." Wahi walk, `id:total` print karte hue.

**Reflection naye idea ko purane se jodta hai: ye frequency chapter ka count array hai, aur saath me wo reset ka niyam jo humne kai test cases ke liye seekha.**
